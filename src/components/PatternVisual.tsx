import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import type {
  LessonConceptSlide,
  PatternColorKey,
  PatternSequenceItem,
  PatternShapeType,
  PatternVisualSpec,
} from '../domain/types';
import { speakIndonesian } from '../utils/speech';

const COLOR_HEX: Record<PatternColorKey, { fill: string; stroke: string; soft: string }> = {
  blue: { fill: '#2563EB', stroke: '#1D4ED8', soft: '#DBEAFE' },
  red: { fill: '#DC2626', stroke: '#B91C1C', soft: '#FEE2E2' },
  yellow: { fill: '#FACC15', stroke: '#CA8A04', soft: '#FEF9C3' },
  orange: { fill: '#F97316', stroke: '#C2410C', soft: '#FFEDD5' },
  pink: { fill: '#EC4899', stroke: '#BE185D', soft: '#FCE7F3' },
  green: { fill: '#16A34A', stroke: '#15803D', soft: '#DCFCE7' },
  purple: { fill: '#8B5CF6', stroke: '#6D28D9', soft: '#EDE9FE' },
  sky: { fill: '#0EA5E9', stroke: '#0369A1', soft: '#E0F2FE' },
  teal: { fill: '#14B8A6', stroke: '#0F766E', soft: '#CCFBF1' },
};

function ShapeSvg({
  shape,
  color,
  px = 46,
}: {
  shape: PatternShapeType;
  color: PatternColorKey;
  px?: number;
}) {
  const palette = COLOR_HEX[color];

  if (shape === 'circle') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="25" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" />
      </svg>
    );
  }

  if (shape === 'triangle') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="32,8 57,54 7,54" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (shape === 'star6') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon
          points="32,5 40,18 55,18 47,32 55,46 40,46 32,59 24,46 9,46 17,32 9,18 24,18"
          fill={palette.fill}
          stroke={palette.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (shape === 'star5') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon
          points="32,6 39,23 58,24 43,36 48,55 32,44 16,55 21,36 6,24 25,23"
          fill={palette.fill}
          stroke={palette.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (shape === 'trapezoid') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="16,14 48,14 58,52 6,52" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (shape === 'pentagon') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="32,7 57,25 48,54 16,54 7,25" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (shape === 'parallelogram') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="18,16 58,16 46,50 6,50" fill={palette.fill} stroke={palette.stroke} strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  }

  if (shape === 'cube') {
    return (
      <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="12,22 32,10 52,22 32,34" fill={palette.soft} stroke={palette.stroke} strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="12,22 32,34 32,56 12,44" fill={palette.fill} stroke={palette.stroke} strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="52,22 32,34 32,56 52,44" fill={palette.stroke} stroke={palette.stroke} strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    );
  }

  // cylinder
  return (
    <svg width={px} height={px} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M14 18 V48 C14 53 50 53 50 48 V18 Z"
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth="2.5"
      />
      <ellipse cx="32" cy="18" rx="18" ry="7" fill={palette.soft} stroke={palette.stroke} strokeWidth="2.5" />
    </svg>
  );
}

function GroupObjectIcon({
  kind,
  index,
}: {
  kind: NonNullable<PatternVisualSpec['groupIcon']>;
  index: number;
}) {
  if (kind === 'crayon') {
    const crayonColors = ['#EF4444', '#22C55E', '#3B82F6', '#EAB308'];
    const c = crayonColors[index % crayonColors.length];
    return (
      <svg width="16" height="28" viewBox="0 0 16 28" aria-hidden="true">
        <polygon points="8,1 13,8 3,8" fill={c} />
        <rect x="3" y="8" width="10" height="19" rx="2" fill={c} stroke="#0F172A" strokeOpacity="0.18" />
        <rect x="3" y="13" width="10" height="4" fill="#FFFFFF" fillOpacity="0.35" />
      </svg>
    );
  }
  if (kind === 'orange') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="13" r="8.5" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" />
        <path d="M12 4.5 C14 2 17 3 16 5.5 C14 6 12.5 5.5 12 4.5 Z" fill="#16A34A" />
      </svg>
    );
  }
  if (kind === 'ball') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.5" />
        <polygon points="12,7 16,10 14.5,15 9.5,15 8,10" fill="#1E293B" />
      </svg>
    );
  }
  if (kind === 'mango') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="13" rx="7" ry="8.5" transform="rotate(-14 12 13)" fill="#EAB308" stroke="#A16207" strokeWidth="1.5" />
        <path d="M12 4 C14.5 2 17 3.5 15.5 5.5" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'watermelon') {
    return (
      <svg width="20" height="18" viewBox="0 0 24 20" aria-hidden="true">
        <path d="M2 14 A10 10 0 0 1 22 14 Z" fill="#EF4444" stroke="#15803D" strokeWidth="2.5" />
        <circle cx="9" cy="11" r="1" fill="#0F172A" />
        <circle cx="12" cy="9" r="1" fill="#0F172A" />
        <circle cx="15" cy="11" r="1" fill="#0F172A" />
      </svg>
    );
  }
  if (kind === 'hat') {
    return (
      <svg width="22" height="18" viewBox="0 0 26 20" aria-hidden="true">
        <path d="M5 14 C5 7 21 7 21 14 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.5" />
        <rect x="2" y="13" width="22" height="3.5" rx="1.7" fill="#0284C7" />
      </svg>
    );
  }
  if (kind === 'egg') {
    return (
      <svg width="16" height="20" viewBox="0 0 18 22" aria-hidden="true">
        <path d="M9 2 C14 2 16 10 16 14 C16 18 13 20 9 20 C5 20 2 18 2 14 C2 10 4 2 9 2 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === 'car' || kind === 'bus' || kind === 'train' || kind === 'scooter') {
    const fill =
      kind === 'car' ? '#F97316' : kind === 'bus' ? '#2563EB' : kind === 'train' ? '#DC2626' : '#16A34A';
    return (
      <svg width="24" height="18" viewBox="0 0 28 20" aria-hidden="true">
        <rect x="3" y="5" width="22" height="10" rx="3" fill={fill} />
        <rect x="6" y="7" width="6" height="4" rx="1" fill="#E0F2FE" />
        <rect x="15" y="7" width="6" height="4" rx="1" fill="#E0F2FE" />
        <circle cx="8" cy="16" r="2.5" fill="#1E293B" />
        <circle cx="20" cy="16" r="2.5" fill="#1E293B" />
      </svg>
    );
  }
  return <span className="club-keep-palette inline-block size-3.5 rounded-full bg-sky-500" />;
}

export const PatternVisual: React.FC<{
  spec: PatternVisualSpec;
  compact?: boolean;
}> = ({ spec, compact = false }) => {
  const sizePxMap: Record<1 | 2 | 3 | 4 | 5, number> = compact
    ? { 1: 22, 2: 30, 3: 38, 4: 46, 5: 56 }
    : { 1: 26, 2: 36, 3: 46, 4: 58, 5: 70 };

  if (spec.variant === 'sequence' && spec.items) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{spec.caption}</p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {spec.items.map((item, idx) => (
            <div
              key={`${item.shape}-${item.color}-${idx}`}
              className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 shadow-xs"
            >
              <ShapeSvg shape={item.shape} color={item.color} px={compact ? 38 : 46} />
              {item.label && (
                <span className="text-[11px] font-bold text-slate-600 tabular-nums">{item.label}</span>
              )}
            </div>
          ))}
          {spec.showMysteryEnd && (
            <div className="flex h-[68px] w-[62px] sm:h-[74px] sm:w-[68px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 text-amber-700">
              <span className="text-2xl font-extrabold">?</span>
              <span className="text-[10px] font-bold uppercase">Berikut</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (spec.variant === 'size' && spec.items) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{spec.caption}</p>
        <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-4 min-h-[96px] pt-2">
          {spec.items.map((item, idx) => (
            <div key={`size-${idx}`} className="flex flex-col items-center gap-1.5">
              <div className="flex items-end justify-center">
                <ShapeSvg shape={item.shape} color={item.color} px={sizePxMap[item.size ?? 3]} />
              </div>
              {item.label && (
                <span className="text-xs font-bold text-slate-600 tabular-nums">{item.label}</span>
              )}
            </div>
          ))}
          {spec.showMysteryEnd && (
            <div className="flex h-[70px] w-[64px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 text-amber-700">
              <span className="text-2xl font-extrabold">?</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (spec.variant === 'quantity-groups' && spec.groups) {
    const iconKind = spec.groupIcon ?? 'orange';
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{spec.caption}</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3">
          {spec.groups.map((grp, idx) => {
            const isMystery = grp.count === null;
            return (
              <div
                key={`grp-${idx}`}
                className={`rounded-xl border p-3 flex flex-col items-center justify-between min-h-[112px] ${
                  isMystery
                    ? 'border-2 border-dashed border-amber-400 bg-amber-50/90'
                    : 'border-slate-200 bg-white shadow-xs'
                }`}
              >
                {grp.label && (
                  <span className="text-[11px] font-bold text-slate-500 mb-1.5">{grp.label}</span>
                )}
                {isMystery ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-amber-700">
                    <span className="text-3xl font-extrabold">?</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-1 my-1 max-w-[120px]">
                    {Array.from({ length: grp.count ?? 0 }).map((_, itemIdx) => (
                      <GroupObjectIcon key={itemIdx} kind={iconKind} index={itemIdx} />
                    ))}
                  </div>
                )}
                <span
                  className={`mt-2 text-xs font-extrabold tabular-nums ${
                    isMystery ? 'text-amber-700' : 'text-slate-700'
                  }`}
                >
                  {isMystery ? 'Isi: ?' : `${grp.count} buah`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (spec.variant === 'quadrant-boxes' && spec.quadrants) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{spec.caption}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {spec.quadrants.map((q, idx) => {
            const isMystery = q.filled === null;
            return (
              <div
                key={`quad-${idx}`}
                className="flex min-w-0 flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-2"
              >
                {isMystery ? (
                  <div className="flex aspect-square w-full max-w-20 items-center justify-center rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 text-2xl font-extrabold text-amber-700">
                    ?
                  </div>
                ) : (
                  <div className="club-keep-palette grid aspect-square w-full max-w-20 grid-cols-2 gap-0.5 rounded-lg border-2 border-slate-800 bg-slate-800 p-0.5">
                    {[0, 1, 2, 3].map((cellIdx) => (
                      <div
                        key={cellIdx}
                        className={`rounded-[2px] ${
                          cellIdx < (q.filled ?? 0) ? 'bg-sky-400' : 'bg-white'
                        }`}
                      />
                    ))}
                  </div>
                )}
                <span className="text-xs font-extrabold text-slate-700">{q.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (spec.variant === 'grid-growth' && spec.gridStages) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">{spec.caption}</p>
        <div className="flex flex-wrap items-end justify-center gap-4">
          {spec.gridStages.map((stage) => {
            const innerLimit = stage.size === 1 ? 1 : stage.size - 1;
            return (
              <div
                key={stage.label}
                className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-3"
              >
                <div
                  className="club-keep-palette grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${stage.size}, minmax(0, 1fr))` }}
                >
                  {Array.from({ length: stage.size * stage.size }).map((_, idx) => {
                    const row = Math.floor(idx / stage.size);
                    const col = idx % stage.size;
                    const isOrange = row < innerLimit && col < innerLimit;
                    return (
                      <div
                        key={idx}
                        className={`h-6 w-6 rounded-sm border ${
                          isOrange
                            ? 'bg-orange-400 border-orange-600'
                            : 'bg-emerald-500 border-emerald-700'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="text-center">
                  <p className="text-xs font-extrabold text-slate-800">{stage.label}</p>
                  <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                    {stage.orangeCount} oranye · {stage.greenCount} hijau
                  </p>
                </div>
              </div>
            );
          })}
          <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 px-4 py-5 text-amber-800">
            <span className="text-2xl font-extrabold">4×4 ?</span>
            <span className="text-xs font-bold mt-1">Gambar 4</span>
          </div>
        </div>
      </div>
    );
  }

  if (spec.variant === 'number-sequence' && spec.numberSteps) {
    const tileThemes = [
      'bg-purple-100/90 border-purple-300 text-purple-950',
      'bg-amber-100/90 border-amber-300 text-amber-950',
      'bg-sky-100/90 border-sky-300 text-sky-950',
      'bg-emerald-100/90 border-emerald-300 text-emerald-950',
      'bg-pink-100/90 border-pink-300 text-pink-950',
      'bg-indigo-100/90 border-indigo-300 text-indigo-950',
    ];

    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{spec.caption}</p>
          {spec.stepRuleLabel && (
            <span className="font-mono text-xs font-extrabold text-indigo-700">
              {spec.stepRuleLabel}
            </span>
          )}
        </div>

        <div tabIndex={0} role="region" aria-label="Urutan bilangan" className="club-keep-palette flex items-center justify-center-safe gap-1 overflow-x-auto rounded-lg px-1 py-1 focus-visible:outline-2 focus-visible:outline-(--club-berry) sm:gap-1.5">
          {spec.numberSteps.map((step, idx) => {
            const isMystery = step.value === null;
            const tileStyle = isMystery
              ? 'border-2 border-dashed border-amber-400 bg-amber-50 text-amber-700'
              : `border-2 ${tileThemes[idx % tileThemes.length]} shadow-xs`;
            const hasConnector = idx < spec.numberSteps!.length - 1;

            return (
              <React.Fragment key={`num-step-${idx}`}>
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div
                    className={`min-w-[46px] sm:min-w-[52px] h-[48px] sm:h-[52px] px-2.5 rounded-2xl flex items-center justify-center font-mono text-lg sm:text-xl font-extrabold tabular-nums ${tileStyle}`}
                  >
                    {isMystery ? '?' : step.value}
                  </div>
                  {step.label && (
                    <span className="text-[11px] font-bold text-slate-500 tabular-nums whitespace-nowrap">
                      {step.label}
                    </span>
                  )}
                </div>

                {hasConnector && (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center justify-center px-0.5 self-center mb-4 shrink-0"
                  >
                    {step.stepLabel ? (
                      <span className="font-mono text-[10px] sm:text-[11px] font-extrabold text-rose-600 leading-none mb-0.5 tabular-nums whitespace-nowrap">
                        {step.stepLabel}
                      </span>
                    ) : null}
                    <span className="text-slate-400 font-bold text-xs sm:text-sm leading-none">→</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};

interface ExplorerPreset {
  id: NonNullable<LessonConceptSlide['patternPresetId']>;
  title: string;
  pageRef: string;
  ruleText: string;
  answerText: string;
  baseSpec: PatternVisualSpec;
  revealedSpec: PatternVisualSpec;
}

const EXPLORER_PRESETS: Record<NonNullable<LessonConceptSlide['patternPresetId']>, ExplorerPreset> = {
  'warna-lingkaran': {
    id: 'warna-lingkaran',
    title: 'Gambar 2.1a: Pola Warna',
    pageRef: 'Hal. 75–76',
    ruleText: 'Aturan: 3 warna berulang terus — Biru, Merah, Kuning.',
    answerText: 'Gambar selanjutnya setelah Kuning adalah Lingkaran Biru!',
    baseSpec: {
      variant: 'sequence',
      caption: 'Biru · Merah · Kuning · Biru · Merah · Kuning · ?',
      items: [
        { shape: 'circle', color: 'blue', label: '1' },
        { shape: 'circle', color: 'red', label: '2' },
        { shape: 'circle', color: 'yellow', label: '3' },
        { shape: 'circle', color: 'blue', label: '4' },
        { shape: 'circle', color: 'red', label: '5' },
        { shape: 'circle', color: 'yellow', label: '6' },
      ],
      showMysteryEnd: true,
    },
    revealedSpec: {
      variant: 'sequence',
      caption: 'Terbuka: Setelah Kuning kembali ke Biru!',
      items: [
        { shape: 'circle', color: 'blue', label: '1' },
        { shape: 'circle', color: 'red', label: '2' },
        { shape: 'circle', color: 'yellow', label: '3' },
        { shape: 'circle', color: 'blue', label: '4' },
        { shape: 'circle', color: 'red', label: '5' },
        { shape: 'circle', color: 'yellow', label: '6' },
        { shape: 'circle', color: 'blue', label: '7 (Biru!)' },
      ],
    },
  },
  'bentuk-bintang': {
    id: 'bentuk-bintang',
    title: 'Gambar 2.1b: Pola Bentuk',
    pageRef: 'Hal. 75',
    ruleText: 'Aturan: 2 Bintang segi-6 oranye, lalu 1 Bintang segi-5 merah muda.',
    answerText: 'Gambar berikutnya memulai ulang: Bintang segi-6 oranye!',
    baseSpec: {
      variant: 'sequence',
      caption: 'Segi-6 · Segi-6 · Segi-5 · Segi-6 · Segi-6 · Segi-5 · ?',
      items: [
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star5', color: 'pink', label: 'B' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star5', color: 'pink', label: 'B' },
      ],
      showMysteryEnd: true,
    },
    revealedSpec: {
      variant: 'sequence',
      caption: 'Terbuka: Kembali ke Bintang segi-6 oranye!',
      items: [
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star5', color: 'pink', label: 'B' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star6', color: 'orange', label: 'A' },
        { shape: 'star5', color: 'pink', label: 'B' },
        { shape: 'star6', color: 'orange', label: 'A (Segi-6!)' },
      ],
    },
  },
  'segitiga-lingkaran': {
    id: 'segitiga-lingkaran',
    title: 'Aktivitas 2.1: Pola Gabungan',
    pageRef: 'Hal. 76',
    ruleText: 'Aturan: Segitiga biru, Segitiga merah muda, Lingkaran kuning.',
    answerText: 'Setelah Lingkaran kuning, gambar ke-7 adalah Segitiga biru!',
    baseSpec: {
      variant: 'sequence',
      caption: 'Segitiga Biru · Segitiga Pink · Lingkaran Kuning · ...',
      items: [
        { shape: 'triangle', color: 'blue', label: '1' },
        { shape: 'triangle', color: 'pink', label: '2' },
        { shape: 'circle', color: 'yellow', label: '3' },
        { shape: 'triangle', color: 'blue', label: '4' },
        { shape: 'triangle', color: 'pink', label: '5' },
        { shape: 'circle', color: 'yellow', label: '6' },
      ],
      showMysteryEnd: true,
    },
    revealedSpec: {
      variant: 'sequence',
      caption: 'Terbuka: Gambar ke-7 adalah Segitiga biru!',
      items: [
        { shape: 'triangle', color: 'blue', label: '1' },
        { shape: 'triangle', color: 'pink', label: '2' },
        { shape: 'circle', color: 'yellow', label: '3' },
        { shape: 'triangle', color: 'blue', label: '4' },
        { shape: 'triangle', color: 'pink', label: '5' },
        { shape: 'circle', color: 'yellow', label: '6' },
        { shape: 'triangle', color: 'blue', label: '7 (Biru!)' },
      ],
    },
  },
  'kubus-membesar': {
    id: 'kubus-membesar',
    title: 'Aktivitas 2.1: Kubus Membesar',
    pageRef: 'Hal. 77',
    ruleText: 'Aturan: Ukuran kubus hijau semakin besar dari kiri ke kanan.',
    answerText: 'Kubus ke-5 berukuran paling besar (Pola Membesar)!',
    baseSpec: {
      variant: 'size',
      caption: 'Ukuran 1 -> 2 -> 3 -> 4 -> ?',
      items: [
        { shape: 'cube', color: 'green', size: 1, label: '1' },
        { shape: 'cube', color: 'green', size: 2, label: '2' },
        { shape: 'cube', color: 'green', size: 3, label: '3' },
        { shape: 'cube', color: 'green', size: 4, label: '4' },
      ],
      showMysteryEnd: true,
    },
    revealedSpec: {
      variant: 'size',
      caption: 'Terbuka: Kubus ke-5 paling besar!',
      items: [
        { shape: 'cube', color: 'green', size: 1, label: '1' },
        { shape: 'cube', color: 'green', size: 2, label: '2' },
        { shape: 'cube', color: 'green', size: 3, label: '3' },
        { shape: 'cube', color: 'green', size: 4, label: '4' },
        { shape: 'cube', color: 'green', size: 5, label: '5 (Terbesar)' },
      ],
    },
  },
  'segitiga-mengecil': {
    id: 'segitiga-mengecil',
    title: 'Aktivitas 2.1: Segitiga Mengecil',
    pageRef: 'Hal. 77',
    ruleText: 'Aturan: Ukuran segitiga oranye semakin kecil dari kiri ke kanan.',
    answerText: 'Segitiga ke-5 berukuran paling kecil (Pola Mengecil)!',
    baseSpec: {
      variant: 'size',
      caption: 'Ukuran 5 -> 4 -> 3 -> 2 -> ?',
      items: [
        { shape: 'triangle', color: 'orange', size: 5, label: '1' },
        { shape: 'triangle', color: 'orange', size: 4, label: '2' },
        { shape: 'triangle', color: 'orange', size: 3, label: '3' },
        { shape: 'triangle', color: 'orange', size: 2, label: '4' },
      ],
      showMysteryEnd: true,
    },
    revealedSpec: {
      variant: 'size',
      caption: 'Terbuka: Segitiga ke-5 paling kecil!',
      items: [
        { shape: 'triangle', color: 'orange', size: 5, label: '1' },
        { shape: 'triangle', color: 'orange', size: 4, label: '2' },
        { shape: 'triangle', color: 'orange', size: 3, label: '3' },
        { shape: 'triangle', color: 'orange', size: 2, label: '4' },
        { shape: 'triangle', color: 'orange', size: 1, label: '5 (Terkecil)' },
      ],
    },
  },
  'tabung-susun': {
    id: 'tabung-susun',
    title: 'Contoh 2.1: 5 Tabung Ungu',
    pageRef: 'Hal. 78–79',
    ruleText: '5 tabung acak bisa disusun Membesar (kecil->besar) atau Mengecil (besar->kecil).',
    answerText: 'Saat dibalik dari terbesar ke terkecil, terbentuk Pola Susunan Mengecil!',
    baseSpec: {
      variant: 'size',
      caption: 'Pola Susunan Membesar (Hal. 78)',
      items: [
        { shape: 'cylinder', color: 'purple', size: 1, label: '1' },
        { shape: 'cylinder', color: 'purple', size: 2, label: '2' },
        { shape: 'cylinder', color: 'purple', size: 3, label: '3' },
        { shape: 'cylinder', color: 'purple', size: 4, label: '4' },
        { shape: 'cylinder', color: 'purple', size: 5, label: '5' },
      ],
    },
    revealedSpec: {
      variant: 'size',
      caption: 'Pola Susunan Mengecil (Hal. 79)',
      items: [
        { shape: 'cylinder', color: 'purple', size: 5, label: '5' },
        { shape: 'cylinder', color: 'purple', size: 4, label: '4' },
        { shape: 'cylinder', color: 'purple', size: 3, label: '3' },
        { shape: 'cylinder', color: 'purple', size: 2, label: '2' },
        { shape: 'cylinder', color: 'purple', size: 1, label: '1' },
      ],
    },
  },
  'topi-bertambah': {
    id: 'topi-bertambah',
    title: 'Contoh 2.2: Pola Topi (+3)',
    pageRef: 'Hal. 80',
    ruleText: 'Aturan: Setiap kelompok topi selalu bertambah +3 (2, 5, 8, 11, ...).',
    answerText: 'Kelompok ke-5 berisi 11 + 3 = 14 topi!',
    baseSpec: {
      variant: 'quantity-groups',
      caption: 'Topi: 2 · 5 · 8 · 11 · ?',
      groupIcon: 'hat',
      groups: [
        { count: 2, label: 'Kel. 1' },
        { count: 5, label: 'Kel. 2' },
        { count: 8, label: 'Kel. 3' },
        { count: 11, label: 'Kel. 4' },
        { count: null, label: 'Kel. 5' },
      ],
    },
    revealedSpec: {
      variant: 'quantity-groups',
      caption: 'Terbuka: 11 + 3 = 14 topi!',
      groupIcon: 'hat',
      groups: [
        { count: 2, label: 'Kel. 1' },
        { count: 5, label: 'Kel. 2' },
        { count: 8, label: 'Kel. 3' },
        { count: 11, label: 'Kel. 4' },
        { count: 14, label: 'Kel. 5 (+3)' },
      ],
    },
  },
  'telur-berkurang': {
    id: 'telur-berkurang',
    title: 'Contoh 2.2: Pola Telur (−3)',
    pageRef: 'Hal. 80–81',
    ruleText: 'Aturan: Setiap kelompok telur berkurang −3 (15, 12, 9, 6, ...).',
    answerText: 'Kelompok ke-5 berisi 6 − 3 = 3 telur!',
    baseSpec: {
      variant: 'quantity-groups',
      caption: 'Telur: 15 · 12 · 9 · 6 · ?',
      groupIcon: 'egg',
      groups: [
        { count: 15, label: 'Kel. 1' },
        { count: 12, label: 'Kel. 2' },
        { count: 9, label: 'Kel. 3' },
        { count: 6, label: 'Kel. 4' },
        { count: null, label: 'Kel. 5' },
      ],
    },
    revealedSpec: {
      variant: 'quantity-groups',
      caption: 'Terbuka: 6 − 3 = 3 telur!',
      groupIcon: 'egg',
      groups: [
        { count: 15, label: 'Kel. 1' },
        { count: 12, label: 'Kel. 2' },
        { count: 9, label: 'Kel. 3' },
        { count: 6, label: 'Kel. 4' },
        { count: 3, label: 'Kel. 5 (−3)' },
      ],
    },
  },
  'semangka-berkurang': {
    id: 'semangka-berkurang',
    title: 'Latihan 2.1: Semangka (−2)',
    pageRef: 'Hal. 83',
    ruleText: 'Aturan: Semangka berkurang −2 tiap kumpulan (18, 16, 14, ...).',
    answerText: 'Kumpulan ke-4 = 12 semangka, dan kumpulan ke-5 = 10 semangka!',
    baseSpec: {
      variant: 'quantity-groups',
      caption: 'Semangka: 18 · 16 · 14 · ? · ?',
      groupIcon: 'watermelon',
      groups: [
        { count: 18, label: '(1)' },
        { count: 16, label: '(2)' },
        { count: 14, label: '(3)' },
        { count: null, label: '(4)' },
        { count: null, label: '(5)' },
      ],
    },
    revealedSpec: {
      variant: 'quantity-groups',
      caption: 'Terbuka: 18, 16, 14, 12, 10 semangka!',
      groupIcon: 'watermelon',
      groups: [
        { count: 18, label: '(1)' },
        { count: 16, label: '(2)' },
        { count: 14, label: '(3)' },
        { count: 12, label: '(4)' },
        { count: 10, label: '(5)' },
      ],
    },
  },
  'kotak-asesmen': {
    id: 'kotak-asesmen',
    title: 'Asesmen 2.1: Kotak Biru (−1)',
    pageRef: 'Hal. 83',
    ruleText: 'Aturan: Bagian berwarna biru berkurang 1 setiap kotak (4 -> 3 -> 2 -> 1).',
    answerText: 'Kotak d memiliki 1 bagian berwarna biru!',
    baseSpec: {
      variant: 'quadrant-boxes',
      caption: 'Kotak a (4), Kotak b (3), Kotak c (2), Kotak d (?)',
      quadrants: [
        { label: 'Kotak a', filled: 4 },
        { label: 'Kotak b', filled: 3 },
        { label: 'Kotak c', filled: 2 },
        { label: 'Kotak d', filled: null },
      ],
    },
    revealedSpec: {
      variant: 'quadrant-boxes',
      caption: 'Terbuka: Kotak d punya 1 bagian biru!',
      quadrants: [
        { label: 'Kotak a (4)', filled: 4 },
        { label: 'Kotak b (3)', filled: 3 },
        { label: 'Kotak c (2)', filled: 2 },
        { label: 'Kotak d (1)', filled: 1 },
      ],
    },
  },
  'pola-angka-plus4': {
    id: 'pola-angka-plus4',
    title: 'Gambar 2.2: Pola +4',
    pageRef: 'Hal. 84',
    ruleText: 'Aturan: Setiap melangkah ke kanan, bilangan selalu bertambah +4 (pola membesar).',
    answerText: '13 + 4 = 17! Jadi bilangan urutan ke-5 adalah 17.',
    baseSpec: {
      variant: 'number-sequence',
      caption: 'Tugas Anto: 1, 5, 9, 13, ...',
      stepRuleLabel: 'Aturan: +4',
      numberSteps: [
        { value: 1, label: 'Ke-1', stepLabel: '+4' },
        { value: 5, label: 'Ke-2', stepLabel: '+4' },
        { value: 9, label: 'Ke-3', stepLabel: '+4' },
        { value: 13, label: 'Ke-4', stepLabel: '+4' },
        { value: null, label: 'Ke-5' },
      ],
    },
    revealedSpec: {
      variant: 'number-sequence',
      caption: 'Terbuka: 1, 5, 9, 13, 17 (selisih +4)',
      stepRuleLabel: 'Aturan: +4',
      numberSteps: [
        { value: 1, label: 'Ke-1', stepLabel: '+4' },
        { value: 5, label: 'Ke-2', stepLabel: '+4' },
        { value: 9, label: 'Ke-3', stepLabel: '+4' },
        { value: 13, label: 'Ke-4', stepLabel: '+4' },
        { value: 17, label: 'Ke-5 (17!)' },
      ],
    },
  },
  'pola-angka-minus6': {
    id: 'pola-angka-minus6',
    title: 'Contoh 2.4: Pola −6',
    pageRef: 'Hal. 86',
    ruleText: 'Aturan: Setiap bilangan dikurangi 6 dari kiri ke kanan (pola bilangan mengecil).',
    answerText: '36 − 6 = 30! Jadi bilangan selanjutnya adalah 30.',
    baseSpec: {
      variant: 'number-sequence',
      caption: 'Pola Mengecil: 54, 48, 42, 36, ...',
      stepRuleLabel: 'Aturan: −6',
      numberSteps: [
        { value: 54, label: 'Ke-1', stepLabel: '−6' },
        { value: 48, label: 'Ke-2', stepLabel: '−6' },
        { value: 42, label: 'Ke-3', stepLabel: '−6' },
        { value: 36, label: 'Ke-4', stepLabel: '−6' },
        { value: null, label: 'Ke-5' },
      ],
    },
    revealedSpec: {
      variant: 'number-sequence',
      caption: 'Terbuka: 54, 48, 42, 36, 30 (kurang 6)',
      stepRuleLabel: 'Aturan: −6',
      numberSteps: [
        { value: 54, label: 'Ke-1', stepLabel: '−6' },
        { value: 48, label: 'Ke-2', stepLabel: '−6' },
        { value: 42, label: 'Ke-3', stepLabel: '−6' },
        { value: 36, label: 'Ke-4', stepLabel: '−6' },
        { value: 30, label: 'Ke-5 (30!)' },
      ],
    },
  },
  'pola-stroberi-amir': {
    id: 'pola-stroberi-amir',
    title: 'Contoh 2.5: Stroberi (+6)',
    pageRef: 'Hal. 87',
    ruleText: 'Setiap hari stroberi Amir bertambah +6 buah: Hari 1 = 10, Hari 2 = 16, Hari 3 = 22.',
    answerText: 'Hari 4 = 28, Hari 5 = 34, Hari 6 = 40, dan Hari 7 = 46 buah stroberi!',
    baseSpec: {
      variant: 'number-sequence',
      caption: 'Panen Stroberi Amir (Hari 1 s.d. Hari 5)',
      stepRuleLabel: 'Aturan: +6 / hari',
      numberSteps: [
        { value: 10, label: 'Hari 1', stepLabel: '+6' },
        { value: 16, label: 'Hari 2', stepLabel: '+6' },
        { value: 22, label: 'Hari 3', stepLabel: '+6' },
        { value: null, label: 'Hari 4', stepLabel: '+6' },
        { value: null, label: 'Hari 5' },
      ],
    },
    revealedSpec: {
      variant: 'number-sequence',
      caption: 'Terbuka: 10, 16, 22, 28, 34 (Hari 7 = 46 buah!)',
      stepRuleLabel: 'Aturan: +6 / hari',
      numberSteps: [
        { value: 10, label: 'Hari 1', stepLabel: '+6' },
        { value: 16, label: 'Hari 2', stepLabel: '+6' },
        { value: 22, label: 'Hari 3', stepLabel: '+6' },
        { value: 28, label: 'Hari 4', stepLabel: '+6' },
        { value: 34, label: 'Hari 5' },
      ],
    },
  },
  'pola-genap-ganjil': {
    id: 'pola-genap-ganjil',
    title: 'Smart MATIKA: Genap (+2)',
    pageRef: 'Hal. 88',
    ruleText: 'Pola bilangan genap selalu bertambah +2 (2, 4, 6, 8, ...), sama seperti pola ganjil (1, 3, 5, 7, ...).',
    answerText: 'Bilangan genap setelah 8 adalah 8 + 2 = 10, lalu 12!',
    baseSpec: {
      variant: 'number-sequence',
      caption: 'Pola Bilangan Genap: 2, 4, 6, 8, ...',
      stepRuleLabel: 'Selisih: +2',
      numberSteps: [
        { value: 2, label: 'Ke-1', stepLabel: '+2' },
        { value: 4, label: 'Ke-2', stepLabel: '+2' },
        { value: 6, label: 'Ke-3', stepLabel: '+2' },
        { value: 8, label: 'Ke-4', stepLabel: '+2' },
        { value: null, label: 'Ke-5' },
      ],
    },
    revealedSpec: {
      variant: 'number-sequence',
      caption: 'Terbuka: 2, 4, 6, 8, 10 (habis dibagi 2)',
      stepRuleLabel: 'Selisih: +2',
      numberSteps: [
        { value: 2, label: 'Ke-1', stepLabel: '+2' },
        { value: 4, label: 'Ke-2', stepLabel: '+2' },
        { value: 6, label: 'Ke-3', stepLabel: '+2' },
        { value: 8, label: 'Ke-4', stepLabel: '+2' },
        { value: 10, label: 'Ke-5 (10!)' },
      ],
    },
  },
};

export const PatternExplorer: React.FC<{
  initialPresetId?: LessonConceptSlide['patternPresetId'];
  lessonPresetIds: Array<NonNullable<LessonConceptSlide['patternPresetId']>>;
}> = ({ initialPresetId, lessonPresetIds }) => {
  const defaultId = initialPresetId ?? lessonPresetIds[0] ?? 'warna-lingkaran';
  const [activeId, setActiveId] = useState<NonNullable<LessonConceptSlide['patternPresetId']>>(defaultId);
  const [revealed, setRevealed] = useState(false);

  const preset = EXPLORER_PRESETS[activeId] ?? EXPLORER_PRESETS['warna-lingkaran'];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sky-600" />
          <h4 className="text-sm font-extrabold text-slate-900">Laboratorium Pola Interaktif</h4>
        </div>
        <button
          type="button"
          onClick={() => speakIndonesian(`${preset.title}. ${preset.ruleText} ${revealed ? preset.answerText : ''}`)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Volume2 className="h-3.5 w-3.5 text-sky-600" />
          Dengarkan
        </button>
      </div>

      {/* Preset selector tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {lessonPresetIds.map((pid) => {
          const item = EXPLORER_PRESETS[pid];
          const isActive = pid === activeId;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => {
                setActiveId(pid);
                setRevealed(false);
              }}
              className={`shrink-0 min-h-[44px] rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                isActive
                  ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <PatternVisual spec={revealed ? preset.revealedSpec : preset.baseSpec} compact />

      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
            Aturan Pola · {preset.pageRef}
          </span>
          {revealed && (
            <button
              type="button"
              onClick={() => setRevealed(false)}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Sembunyikan
            </button>
          )}
        </div>
        <p className="text-sm font-semibold text-slate-800">{preset.ruleText}</p>
        {revealed && (
          <p className="text-sm font-extrabold text-emerald-700 pt-1">{preset.answerText}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold transition cursor-pointer ${
          revealed
            ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            : 'bg-amber-500 text-white hover:bg-amber-600 shadow-xs'
        }`}
      >
        {revealed ? (
          <>
            <EyeOff className="h-4 w-4" />
            Tutup Jawaban Pola
          </>
        ) : (
          <>
            <Eye className="h-4 w-4" />
            {preset.id === 'tabung-susun' ? 'Balik Jadi Pola Mengecil' : 'Buka Jawaban Pola (?)'}
          </>
        )}
      </button>
    </div>
  );
};
