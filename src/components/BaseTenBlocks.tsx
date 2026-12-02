import { Minus, Plus, RotateCcw, Volume2 } from 'lucide-react';
import { terbilangKapital, uraiNilaiTempat } from '../domain/numberWords';
import { speakIndonesian } from '../utils/speech';

interface BaseTenBlocksProps {
  ratusan: number; // 0..10 (10 ratusan = 1.000)
  puluhan: number; // 0..9
  satuan: number; // 0..9
  interactive?: boolean;
  onChange?: (next: { ratusan: number; puluhan: number; satuan: number }) => void;
  highlightPlace?: 'ribuan' | 'ratusan' | 'puluhan' | 'satuan' | 'all' | null;
  hideAnswerReadout?: boolean;
  compact?: boolean;
}

function HundredPlateSvg({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 drop-shadow-[0_1px_1px_rgba(2,132,199,0.2)]"
      role="img"
      aria-label={`Papan ratusan ke-${index + 1}`}
    >
      <rect x="2" y="2" width="56" height="56" rx="4" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
      {Array.from({ length: 9 }).map((_, i) => {
        const pos = 2 + ((i + 1) * 56) / 10;
        return (
          <g key={i} stroke="#BAE6FD" strokeWidth="0.7" opacity="0.85">
            <line x1={pos} y1="2" x2={pos} y2="58" />
            <line x1="2" y1={pos} x2="58" y2={pos} />
          </g>
        );
      })}
    </svg>
  );
}

function TenRodSvg({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 16 60"
      className="w-4 h-12 sm:h-14 shrink-0"
      role="img"
      aria-label={`Batang puluhan ke-${index + 1}`}
    >
      <rect x="2" y="2" width="12" height="56" rx="2.5" fill="#10B981" stroke="#047857" strokeWidth="1.6" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 2 + ((i + 1) * 56) / 10;
        return <line key={i} x1="2" y1={y} x2="14" y2={y} stroke="#A7F3D0" strokeWidth="0.8" />;
      })}
    </svg>
  );
}

function OneCubeSvg({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="w-5 h-5 shrink-0"
      role="img"
      aria-label={`Kubus satuan ke-${index + 1}`}
    >
      <rect x="2" y="2" width="16" height="16" rx="3" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
      <rect x="5" y="5" width="4" height="4" rx="1" fill="#FEF3C7" opacity="0.7" />
    </svg>
  );
}

export function BaseTenBlocks({
  ratusan,
  puluhan,
  satuan,
  interactive = false,
  onChange,
  highlightPlace = null,
  hideAnswerReadout = false,
  compact = false,
}: BaseTenBlocksProps) {
  const safeRatusan = Math.max(0, Math.min(10, ratusan));
  const safePuluhan = safeRatusan === 10 ? 0 : Math.max(0, Math.min(9, puluhan));
  const safeSatuan = safeRatusan === 10 ? 0 : Math.max(0, Math.min(9, satuan));
  const total = safeRatusan * 100 + safePuluhan * 10 + safeSatuan;
  const info = uraiNilaiTempat(total);

  const updatePlace = (place: 'ratusan' | 'puluhan' | 'satuan', delta: number) => {
    if (!onChange) return;
    if (place === 'ratusan') {
      const nextR = Math.max(0, Math.min(10, safeRatusan + delta));
      onChange({
        ratusan: nextR,
        puluhan: nextR === 10 ? 0 : safePuluhan,
        satuan: nextR === 10 ? 0 : safeSatuan,
      });
    } else if (place === 'puluhan') {
      if (safeRatusan === 10 && delta > 0) return;
      const nextP = Math.max(0, Math.min(9, safePuluhan + delta));
      onChange({ ratusan: safeRatusan, puluhan: nextP, satuan: safeSatuan });
    } else {
      if (safeRatusan === 10 && delta > 0) return;
      const nextS = Math.max(0, Math.min(9, safeSatuan + delta));
      onChange({ ratusan: safeRatusan, puluhan: safePuluhan, satuan: nextS });
    }
  };

  const isHighlighted = (place: 'ratusan' | 'puluhan' | 'satuan') =>
    highlightPlace === place || highlightPlace === 'all' || (highlightPlace === 'ribuan' && place === 'ratusan');

  return (
    // Warna baki mengikuti sebutan di soal (papan biru, batang hijau, kubus oranye), bukan tema.
    <div className="club-keep-palette space-y-4">
      {/* Three Place-Value Trays */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Ratusan Tray */}
        <div
          className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
            isHighlighted('ratusan')
              ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-200'
              : 'bg-sky-50/45 border-sky-200/80'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-sky-900">Ratusan</p>
              {!hideAnswerReadout && (
                <p className="text-xs font-mono font-bold text-sky-700 tabular-nums">
                  {safeRatusan} · ({safeRatusan * 100})
                </p>
              )}
            </div>

            <div
              data-testid="tray-ratusan"
              className={`flex flex-wrap gap-1.5 items-start content-start ${
                compact ? 'min-h-[68px]' : 'min-h-[112px]'
              }`}
            >
              {safeRatusan === 0 ? (
                <p className="text-xs text-slate-600 italic self-center">Belum ada papan ratusan</p>
              ) : (
                Array.from({ length: safeRatusan }).map((_, i) => <HundredPlateSvg key={i} index={i} />)
              )}
            </div>
          </div>

          {interactive && (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-sky-200/60">
              <button
                type="button"
                aria-label="Kurangi papan ratusan"
                disabled={safeRatusan <= 0}
                onClick={() => updatePlace('ratusan', -1)}
                className="min-h-11 rounded-xl bg-white border border-sky-200 text-sky-700 hover:bg-sky-100 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Tambah papan ratusan"
                disabled={safeRatusan >= 10}
                onClick={() => updatePlace('ratusan', 1)}
                className="min-h-11 rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Puluhan Tray */}
        <div
          className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
            isHighlighted('puluhan')
              ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200'
              : 'bg-emerald-50/45 border-emerald-200/80'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-emerald-900">Puluhan</p>
              {!hideAnswerReadout && (
                <p className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
                  {safePuluhan} · ({safePuluhan * 10})
                </p>
              )}
            </div>

            <div
              data-testid="tray-puluhan"
              className={`flex flex-wrap gap-1.5 items-end content-start ${
                compact ? 'min-h-[68px]' : 'min-h-[112px]'
              }`}
            >
              {safePuluhan === 0 ? (
                <p className="text-xs text-slate-600 italic self-center">
                  {safeRatusan === 10 ? '10 ratusan = 1.000 (maksimum)' : '0 batang puluhan'}
                </p>
              ) : (
                Array.from({ length: safePuluhan }).map((_, i) => <TenRodSvg key={i} index={i} />)
              )}
            </div>
          </div>

          {interactive && (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-emerald-200/60">
              <button
                type="button"
                aria-label="Kurangi batang puluhan"
                disabled={safePuluhan <= 0}
                onClick={() => updatePlace('puluhan', -1)}
                className="min-h-11 rounded-xl bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Tambah batang puluhan"
                disabled={safePuluhan >= 9 || safeRatusan === 10}
                onClick={() => updatePlace('puluhan', 1)}
                className="min-h-11 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Satuan Tray */}
        <div
          className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
            isHighlighted('satuan')
              ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-200'
              : 'bg-amber-50/45 border-amber-200/80'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-amber-950">Satuan</p>
              {!hideAnswerReadout && (
                <p className="text-xs font-mono font-bold text-amber-800 tabular-nums">
                  {safeSatuan} · ({safeSatuan})
                </p>
              )}
            </div>

            <div
              data-testid="tray-satuan"
              className={`flex flex-wrap gap-2 items-start content-start ${
                compact ? 'min-h-[68px]' : 'min-h-[112px]'
              }`}
            >
              {safeSatuan === 0 ? (
                <p className="text-xs text-slate-600 italic self-center">0 kubus satuan</p>
              ) : (
                Array.from({ length: safeSatuan }).map((_, i) => <OneCubeSvg key={i} index={i} />)
              )}
            </div>
          </div>

          {interactive && (
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-amber-200/60">
              <button
                type="button"
                aria-label="Kurangi kubus satuan"
                disabled={safeSatuan <= 0}
                onClick={() => updatePlace('satuan', -1)}
                className="min-h-11 rounded-xl bg-white border border-amber-200 text-amber-800 hover:bg-amber-100 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Tambah kubus satuan"
                disabled={safeSatuan >= 9 || safeRatusan === 10}
                onClick={() => updatePlace('satuan', 1)}
                className="min-h-11 rounded-xl bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Pedagogical Readout (shown in exploration/learning mode) */}
      {!hideAnswerReadout && (
        <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline gap-3">
              <span
                data-testid="blocks-total-number"
                className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums"
              >
                {info.formattedNumber}
              </span>
              <span className="text-sm font-mono text-slate-600 tabular-nums">
                = {info.expandedForm}
              </span>
            </div>
            <p className="text-base font-semibold text-sky-800">
              Dibaca: &ldquo;{terbilangKapital(total)}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => speakIndonesian(`${info.wordForm}`)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              Dengarkan
            </button>
            {interactive && onChange && (
              <button
                type="button"
                aria-label="Atur ulang kubus ke 0"
                onClick={() => onChange({ ratusan: 0, puluhan: 0, satuan: 0 })}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
