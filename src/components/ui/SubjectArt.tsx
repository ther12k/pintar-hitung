import type { ReactNode } from 'react';
import type { ClubTopicId } from '../../domain/english/club';

const ink = '#302738';
const paper = '#fffaf2';
const berry = '#9f1745';
const teal = '#296b63';
const ochre = '#e9ad56';

function blockMarks(width: number, height: number, columns: number) {
  return [
    ...Array.from({ length: columns - 1 }, (_, i) => `M${width * (i + 1) / columns} 0v${height}`),
    ...Array.from({ length: 9 }, (_, i) => `M0 ${height * (i + 1) / 10}h${width}`),
  ].join('');
}

// Empat sisi sayatan kecil membentuk siluet gerigi, bukan bingkai titik-titik.
const stampEdge = `M4 4${'h2q2 5 4 0h2'.repeat(10)}${'v2q-5 2 0 4v2'.repeat(10)}${'h-2q-2-5-4 0h-2'.repeat(10)}${'v-2q5-2 0-4v-2'.repeat(10)}Z`;

function Portrait({ skin, shirt, hair }: { skin: string; shirt: string; hair: 'curl' | 'fringe' | 'bun' }) {
  return (
    <g stroke={ink} strokeWidth="1.5">
      {hair === 'bun' && <path d="M18 9C13 0 20-4 25-2s8 8 3 13Z" fill={ink} />}
      <path d="M-2 53C-1 40 4 32 14 31c12-2 19 7 21 22Z" fill={shirt} />
      <path d="M11 26l.2 6.5 5 3.6 5-4.8-.8-6Z" fill={skin} />
      <path d="M4 14C3 6 8 2 15 2c8-1 14 5 13 14 4-2 5 4 1 6l-2 1c-2 5-5 8-11 8S6 28 4 22c-5 0-6-7-1-7Z" fill={skin} />
      {hair === 'curl' ? (
        <path d="M3 17C-3 14-2 8 2 7 0 2 6-1 10 1c2-5 8-5 11-2 6-2 11 2 9 6 6 5 2 12-2 13l-2-8c-2 3-6 3-8 0-3 4-8 4-11 1Z" fill={ink} />
      ) : (
        <path d="M3 18C-1 6 6-1 15-1c11-1 17 7 14 19l-3-3-2-8c-5 5-10 5-15 3l-3 8Z" fill={ink} />
      )}
      <g fill={ink} stroke="none"><ellipse cx="11" cy="18.5" rx="1.2" ry="1.6" /><ellipse cx="22" cy="18" rx="1.2" ry="1.6" /></g>
      <path d="M14 24q3 3 6-1" fill="none" />
      <path d="m7 37 4 3m13-4-2 3" fill="none" opacity=".6" />
    </g>
  );
}

// Warna kubus mengikuti alat peraga: papan biru, batang hijau, kubus oranye.
const pictures: Record<ClubTopicId | 'matematika' | 'ipas', { sky: string; picture: ReactNode }> = {
  hello: {
    sky: '#f5c9c4',
    picture: <>
      <path d="M-2 51q21-10 36 1t33-5v20H-2Z" fill="#e8a8a8" />
      <g transform="translate(3 21)"><Portrait skin="#c98d68" shirt={teal} hair="curl" /></g>
      <path d="M30 55q5 0 9-9l7 3c-4 15-10 18-16 17" fill={teal} stroke={ink} strokeWidth="1.5" />
      <path d="M39 46c-4-3-5-8-3-9 2-1 3 3 4 3l-2-9c0-3 3-3 4 0l2 6-1-9c0-3 3-3 4 0l1 8 1-6c1-3 4-2 3 1l-1 10q0 5-6 9Z" fill="#c98d68" stroke={ink} strokeWidth="1.4" />
      <path d="m54 37 5-3m-4 9 6-1M6 14l-3-3" fill="none" stroke={berry} strokeWidth="2" />
      <path d="M28 4Q38 1 53 3c7 1 8 14 2 16-5 2-12 1-17 1l-7 5 1-6c-9 0-11-12-4-15Z" fill={paper} stroke={ink} strokeWidth="1.6" />
      <path d="m32 8-1 8m7-9-1 9m-5-4 5-.5m6 0-.6 4m.8-8.2v.1m8-1.1-1 5.7m-.7 3v.1" fill="none" stroke={berry} strokeWidth="2.1" />
    </>,
  },
  family: {
    sky: '#f2ddab',
    picture: <>
      <path d="M-2 2q32 12 68-1" fill="none" stroke="#89714c" strokeWidth="1.4" />
      <path d="m5 4 6 1-3 6Zm16 3 7 .5-4 6Zm19 .2 7-1-3 6Zm15-2 6-2-1 6Z" fill={teal} />
      <g transform="translate(1 16) scale(.85)"><Portrait skin="#c78b67" shirt={ochre} hair="curl" /></g>
      <g transform="translate(35 13) scale(.91)"><Portrait skin="#e5b591" shirt={teal} hair="bun" /></g>
      <g transform="translate(18 33) scale(.84)"><Portrait skin="#d9a17a" shirt={berry} hair="fringe" /></g>
    </>,
  },
  home: {
    sky: '#c3dfd1',
    picture: <>
      <circle cx="13" cy="13" r="7" fill={ochre} />
      <path d="M-3 50q13-11 30-4t39-4v25H-3Z" fill="#89b49c" />
      <g stroke={ink} strokeWidth="1.7">
        <path d="m46 21-.5-12 6 .5.5 17Z" fill={ochre} />
        <path d="M12 31 34 13l21 17-1 24-42 1Z" fill={paper} />
        <path d="m7 31 26-23 27 21-3 5-24-18-22 20Z" fill={berry} />
        <path d="m18 53-.3-11q1-6 6-6t6 6l-.2 12Z" fill={teal} />
        <path d="m37 35 11-.3-.2 10-11 .5Zm5.3.2v9.5m-5-5 10-.2" fill={ochre} />
        <path d="m16 56 16-.5 2 3-21 .6Z" fill="#d8bd96" />
      </g>
      <path d="m5 55 2-5 1 5m47 1 1-5 2 3 3-6M18 62l10-.5" fill="none" stroke={teal} strokeWidth="1.5" />
    </>,
  },
  matematika: {
    sky: '#d9e7f0',
    picture: <>
      <path d="M-2 53q20-6 34 0t34-2v15H-2Z" fill="#b9d8c4" />
      <g stroke={ink} strokeWidth="1.5" strokeLinejoin="round">
        <rect x="5" y="24" width="26" height="26" rx="2" fill="#0284c7" />
        <path d={blockMarks(26, 26, 10)} transform="translate(5 24)" fill="none" stroke="#fff" strokeWidth=".45" />
        <rect x="36" y="24" width="8" height="26" rx="1.5" fill="#10b981" />
        <path d={blockMarks(8, 26, 1)} transform="translate(36 24)" fill="none" stroke="#fff" strokeWidth=".55" />
        <rect x="48" y="37" width="13" height="13" rx="2" fill="#f59e0b" />
      </g>
      <path d="M18 24V9" fill="none" stroke={ink} strokeWidth="1.5" />
      <path d="M18 9h15l-4.5 4.5L33 18H18Z" fill={berry} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
    </>,
  },
  ipas: {
    sky: '#d4ead6',
    picture: <>
      <circle cx="50" cy="16" r="8" fill={ochre} stroke={ink} strokeWidth="1.5" />
      <path d="m52 3 1-4m9 8 4-2M42 6l-2-4" fill="none" stroke="#ce9546" strokeWidth="1.6" />
      <path d="M-2 52q18-8 34-2t34-4v18H-2Z" fill="#8fc49a" />
      <path d="M32 56V29" fill="none" stroke="#3f7d4e" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 41C20 41 13 31 15 24c10-2 19 5 17 17Z" fill="#58ab63" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 33c12 0 19-10 17-17-10-2-19 5-17 17Z" fill="#7cc36f" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="56" rx="13" ry="4.5" fill="#a8774f" stroke={ink} strokeWidth="1.5" />
    </>,
  },
};

/** Perangko bergerigi; gambar di dalamnya berukuran 64x64. Labelnya diberi judul di dekatnya. */
export function StampFrame({ sky, picture, className }: { sky: string; picture: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 88 88" width="88" height="88" className={className} aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <path d={stampEdge} fill="#fff4db" stroke="#897761" strokeWidth="1.3" />
      <svg x="12" y="12" width="64" height="64" viewBox="0 0 64 64" overflow="hidden">
        <rect width="64" height="64" fill={sky} />
        {picture}
      </svg>
      <path d="m12 12 64-.3.4 64-64.4.3Z" fill="none" stroke={ink} strokeWidth="1.5" />
    </svg>
  );
}

/** Perangko untuk satu tema Bahasa Inggris. */
export function ClubStamp({ topic, className }: { topic: ClubTopicId; className?: string }) {
  const { sky, picture } = pictures[topic];
  return <StampFrame sky={sky} picture={picture} className={className} />;
}

/** Perangko untuk satu mata pelajaran; Bahasa Inggris memakai gambar tema Kenalan. */
export function SubjectStamp({ subject, className }: { subject: 'matematika' | 'ipas' | 'bahasa-inggris'; className?: string }) {
  const { sky, picture } = pictures[subject === 'bahasa-inggris' ? 'hello' : subject];
  return <StampFrame sky={sky} picture={picture} className={className} />;
}

/** Kartu pos "Rumah Bilangan": rumah dari papan, batang, dan kubus nilai tempat. */
export function MathPostcardArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 266" width="420" height="266" className={className} aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-5 211 133)">
        <path d="m32 26 357 1 1 209-358 2Z" fill="#f1d5a0" stroke="#9e8669" strokeWidth="1.4" />
        <path d="m40 228 338-1m-334-5 208 .3" fill="none" stroke="#c5a77b" strokeWidth="1.2" />
      </g>
      <g transform="rotate(2 210 132)">
        <path d="m25 24 368-1 2 216-369 2Z" fill="#fff5db" stroke={ink} strokeWidth="1.8" />
        <svg x="37" y="35" width="345" height="171" viewBox="0 0 345 171" overflow="hidden">
          <rect width="345" height="171" fill="#cfe4ee" />
          <g fill="#fff4d9"><path d="M-7 29q9-9 17-6C13 9 29 8 35 17q14-6 22 6l7 6Z" /><path d="M171 30q4-6 10-5c1-9 13-13 18-5 8-1 12 4 15 8Z" /><path d="M270 44q6-7 13-5c2-8 14-10 19-3 8-1 13 4 16 8Z" /></g>
          <circle cx="300" cy="28" r="20" fill="#edb95c" />
          <path d="m276 18-7-4m35-8V0m33 15 8-3m-5 31 7 4m-70 8-6 5" fill="none" stroke="#ce9546" strokeWidth="2" />
          <path d="M-6 112q32-33 75-21t65 5c33-18 56-40 87-31 24 6 45 29 71 19s38-17 61-13v83H-6Z" fill="#92baa5" />
          <path d="M-7 120q72-26 148-8c56 14 118-29 211-20v81H-7Z" fill="#729f8c" />
          <path d="M96 172c22-24 54-46 78-56 14-6 24-6 26 0 2 5-6 10-18 18-22 15-40 26-56 38Z" fill="#f6dfad" />
          {/* Rumah dari alat peraga */}
          <g stroke={ink} strokeWidth="1.7" strokeLinejoin="round">
            <rect x="136" y="106" width="46" height="46" rx="2" fill="#0284c7" />
            <rect x="196" y="106" width="46" height="46" rx="2" fill="#0284c7" />
            <path d={blockMarks(46, 46, 10)} transform="translate(136 106)" fill="none" stroke="#fff" strokeWidth=".6" />
            <path d={blockMarks(46, 46, 10)} transform="translate(196 106)" fill="none" stroke="#fff" strokeWidth=".6" />
            <rect x="186" y="106" width="6" height="46" rx="1.2" fill="#10b981" />
            <path d={blockMarks(6, 46, 1)} transform="translate(186 106)" fill="none" stroke="#fff" strokeWidth=".6" />
            <rect x="176" y="122" width="18" height="30" rx="3" fill={teal} />
            <circle cx="189" cy="138" r="1.6" fill={paper} stroke="none" />
            <path d="M188 62 126 108h124Z" fill={berry} />
            <rect x="226" y="72" width="14" height="14" rx="2" fill="#f59e0b" />
          </g>
          <path d="M188 62V30" fill="none" stroke={ink} strokeWidth="1.8" />
          <path d="M188 30h34l-9 8 9 8h-34Z" fill="#e9ad56" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="m192 40 5-5 5 5 5-5" fill="none" stroke={ink} strokeWidth="1.4" />
          {/* Batu loncatan bernomor di jalan setapak */}
          {[[54, 143, '10'], [89, 151, '20'], [126, 157, '30']].map(([x, y, label]) => (
            <g key={label}>
              <ellipse cx={Number(x)} cy={Number(y)} rx="16" ry="12" fill="#ead7a8" stroke="#527e71" strokeWidth="1.1" />
              <text x={Number(x)} y={Number(y) + 7} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="22" fontWeight="700" fill="#2d5a4f">{label}</text>
            </g>
          ))}
          <g stroke={teal} strokeWidth="1.8" fill="#518c77">
            <path d="M10 165q14-29 14-48m-6 28c-8-1-12-6-13-13 8 1 12 5 13 13Zm4-13c-4-6-5-11-3-17 6 4 6 10 3 17Zm-7 21c4-9 9-13 17-14-2 8-8 13-17 14Z" />
            <path d="M314 166q14-20 17-42m-7 26c-8-3-11-8-10-14 7 2 10 7 10 14Zm3-10c1-10 6-15 14-18-1 9-6 15-14 18Zm-7 18c4-7 12-10 18-9-3 7-10 10-18 9Z" />
          </g>
        </svg>
        <path d="m37 35 345-.5.5 171-345 .5Z" fill="none" stroke={ink} strokeWidth="1.5" />
        <text x="47" y="228" fontFamily="'Bricolage Grotesque', sans-serif" fontSize="22" fontWeight="800" fill={berry}>Ayo berhitung!</text>
        <path d="m220 221 66-.4m-63 5 44-.2" fill="none" stroke="#baa58a" strokeWidth="1.3" />
        <g transform="translate(359 224)" fill="none" stroke={teal} strokeWidth="1.3">
          <circle r="9" /><path d="M-5-2h10m-10 4h10m-25-4h8m-10 4h10" />
        </g>
      </g>
    </svg>
  );
}
