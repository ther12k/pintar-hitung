import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Volume2 } from 'lucide-react';
import { ORDERED_TEXTBOOK_PAGES } from '../domain/curriculum';
import { formatLambangBilangan, terbilangKapital, uraiNilaiTempat } from '../domain/numberWords';
import type { ChapterId, LessonId } from '../domain/types';
import { speakIndonesian } from '../utils/speech';

interface TextbookPageGuideProps {
  onStartLesson: (lessonId: LessonId) => void;
}

export function TextbookPageGuide({ onStartLesson }: TextbookPageGuideProps) {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterId>('all');
  const [selectedPageNumber, setSelectedPageNumber] = useState<number>(
    ORDERED_TEXTBOOK_PAGES[0]?.pageNumber ?? 4,
  );

  const visiblePages =
    chapterFilter === 'all'
      ? ORDERED_TEXTBOOK_PAGES
      : ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === chapterFilter);

  const pageIdx = Math.max(
    0,
    visiblePages.findIndex((p) => p.pageNumber === selectedPageNumber),
  );
  const currentPage = visiblePages[pageIdx] ?? visiblePages[0] ?? ORDERED_TEXTBOOK_PAGES[0];
  const [activeNumber, setActiveNumber] = useState<number>(currentPage.demoNumbers[0] ?? 125);

  const handleSelectChapter = (nextFilter: 'all' | ChapterId) => {
    setChapterFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? ORDERED_TEXTBOOK_PAGES
        : ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === nextFilter);
    const first = nextList[0];
    if (first) {
      setSelectedPageNumber(first.pageNumber);
      setActiveNumber(first.demoNumbers[0] ?? 125);
    }
  };

  const handleSelectPage = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(visiblePages.length - 1, idx));
    const nextPg = visiblePages[safeIdx];
    if (!nextPg) return;
    setSelectedPageNumber(nextPg.pageNumber);
    setActiveNumber(nextPg.demoNumbers[0] ?? 125);
  };

  const bab1PageCount = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-1').length;
  const bab2PageCount = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-2').length;
  const bab3PageCount = ORDERED_TEXTBOOK_PAGES.filter((p) => p.chapter === 'bab-3').length;
  const numberInfo = uraiNilaiTempat(activeNumber);
  const isRotatedLeft = currentPage.imageRotation === -90;
  const chapterShortLabel =
    currentPage.chapter === 'bab-3'
      ? 'Bab 3'
      : currentPage.chapter === 'bab-2'
        ? 'Bab 2'
        : 'Bab 1';
  const chapterFullLabel =
    currentPage.chapter === 'bab-3'
      ? 'Bab 3: Operasi Hitung Ratusan · '
      : currentPage.chapter === 'bab-2'
        ? 'Bab 2: Pola Gambar & Bilangan · '
        : 'Bab 1: Bilangan Cacah · ';

  return (
    <section
      aria-label="Panduan buku per halaman"
      className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs"
    >
      {/* Header + Chapter Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700">
            <BookOpen className="w-4 h-4" />
            <span>Urutan Buku Matematika SD Kelas III · {ORDERED_TEXTBOOK_PAGES.length} Halaman Terpandu</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Penjelasan Buku Per Halaman (Hal. 4–59, 75–88 &amp; 101–109)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Geser daftar halaman di bawah untuk melihat foto buku terurut rapi beserta penjelasan mudahnya.
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto" role="group" aria-label="Filter bab buku">
          {[
            { id: 'all' as const, label: `Semua (${ORDERED_TEXTBOOK_PAGES.length})` },
            { id: 'bab-1' as const, label: `Bab 1 (${bab1PageCount})` },
            { id: 'bab-2' as const, label: `Bab 2 (${bab2PageCount})` },
            { id: 'bab-3' as const, label: `Bab 3 (${bab3PageCount})` },
          ].map((btn) => {
            const active = chapterFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectChapter(btn.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tablet-first Horizontal Snap Page Rail */}
      <div
        role="tablist"
        aria-label="Pilih halaman buku berurutan"
        className="flex items-center gap-1.5 overflow-x-auto pb-2 snap-x"
      >
        {visiblePages.map((pg, idx) => {
          const isSelected = pg.pageNumber === currentPage.pageNumber;
          return (
            <button
              key={pg.pageNumber}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`Buka penjelasan Halaman ${pg.pageNumber}`}
              onClick={() => handleSelectPage(idx)}
              className={`shrink-0 snap-start min-h-[44px] px-3.5 py-2 rounded-xl font-mono text-xs font-bold tabular-nums transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-sky-600 text-white shadow-xs'
                  : pg.chapter === 'bab-3'
                    ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : pg.chapter === 'bab-2'
                      ? 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-800'
              }`}
            >
              Hal. {pg.pageNumber}
            </button>
          );
        })}
      </div>

      {/* Tablet-first 2-Column Content: Original Textbook Photo (Left) + Detailed Child-Friendly Explanation (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Original Page Photo */}
        <div className="md:col-span-5 space-y-2.5">
          <div
            className={`relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 w-full flex items-center justify-center ${
              isRotatedLeft ? 'aspect-[16/10]' : 'aspect-[3/4] max-h-[460px]'
            }`}
          >
            {currentPage.imagePath ? (
              <img
                src={currentPage.imagePath}
                alt={currentPage.title}
                referrerPolicy="no-referrer"
                className={
                  isRotatedLeft
                    ? 'h-[160%] w-[62.5%] max-w-none object-contain -rotate-90'
                    : 'w-full h-full object-contain'
                }
              />
            ) : (
              <div className="w-full h-full bg-sky-50/70 p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-xs font-extrabold text-sky-700">
                    HALAMAN {currentPage.pageNumber}
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {currentPage.sectionLabel}
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-sky-200 px-5 py-4 font-mono text-2xl font-extrabold text-slate-900 tabular-nums shadow-xs">
                  {currentPage.demoNumbers.length >= 3
                    ? `${currentPage.demoNumbers[0]} − ${currentPage.demoNumbers[1]} = ${currentPage.demoNumbers[2]}`
                    : currentPage.demoNumbers.join(' · ')}
                </div>
                <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
                  Ringkasan visual konsep buku halaman {currentPage.pageNumber}. Ketuk angka di sebelah kanan untuk melihat uraiannya.
                </p>
              </div>
            )}
          </div>
          <p className="text-xs text-slate-500 text-center tabular-nums">
            {chapterShortLabel} · Halaman {currentPage.pageNumber} ({pageIdx + 1}/{visiblePages.length}) · {currentPage.sectionLabel}
          </p>
        </div>

        {/* Explanation + Key Points + Interactive Number Inspector */}
        <div className="md:col-span-7 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-sky-700">
                {chapterFullLabel}
                {currentPage.sectionLabel}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {currentPage.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                speakIndonesian(`${currentPage.title}. ${currentPage.explanation}`)
              }
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              Bacakan Penjelasan
            </button>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">{currentPage.explanation}</p>

          {/* Key Points List */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 sm:p-5 space-y-3">
            <p className="text-xs font-bold text-slate-700">
              Poin Penting di Halaman {currentPage.pageNumber}
            </p>
            <ul className="space-y-2.5">
              {currentPage.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Example Inspector for Numbers on This Page */}
          <div className="rounded-2xl bg-sky-50/60 border border-sky-200 p-4 space-y-3">
            <p className="text-xs font-bold text-sky-900">
              {currentPage.chapter === 'bab-2'
                ? `Bilangan Pola di Halaman ${currentPage.pageNumber} (ketuk untuk mendengar):`
                : `Contoh Bilangan di Halaman ${currentPage.pageNumber} (ketuk untuk mengurai & mendengar):`}
            </p>
            <div className="flex flex-wrap gap-2">
              {currentPage.demoNumbers.map((num) => {
                const isSelected = num === activeNumber;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setActiveNumber(num);
                      speakIndonesian(terbilangKapital(num));
                    }}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-xl font-mono text-sm font-bold tabular-nums border transition-colors ${
                      isSelected
                        ? 'bg-sky-600 border-sky-600 text-white'
                        : 'bg-white border-sky-200 text-sky-900 hover:bg-sky-100'
                    }`}
                  >
                    {formatLambangBilangan(num)}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-xl bg-white border border-sky-200/80 p-3">
                <p className="text-[11px] font-semibold text-slate-500">Lambang Bilangan</p>
                <p className="font-mono text-lg font-extrabold text-slate-900 tabular-nums">
                  {numberInfo.formattedNumber}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-sky-200/80 p-3">
                <p className="text-[11px] font-semibold text-slate-500">Bentuk Panjang</p>
                <p className="font-mono text-sm font-bold text-sky-800 tabular-nums mt-0.5">
                  {numberInfo.expandedForm}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-sky-200/80 p-3">
                <p className="text-[11px] font-semibold text-slate-500">Cara Membaca</p>
                <p className="text-sm font-bold text-emerald-800 leading-snug mt-0.5">
                  {terbilangKapital(activeNumber)}
                </p>
              </div>
            </div>
          </div>

          {/* Prev / Next Page & Practice CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pageIdx === 0}
                onClick={() => handleSelectPage(pageIdx - 1)}
                className="min-h-[48px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                Hal. Sebelumnya
              </button>
              <button
                type="button"
                disabled={pageIdx === visiblePages.length - 1}
                onClick={() => handleSelectPage(pageIdx + 1)}
                className="min-h-[48px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                Hal. Berikutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onStartLesson(currentPage.relatedLessonId)}
              className="min-h-[48px] px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              Latihan Materi Hal. {currentPage.pageNumber}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
