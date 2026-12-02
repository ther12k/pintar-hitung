export { ClubStamp } from '../ui/SubjectArt';

const ink = '#302738';
const paper = '#fffaf2';
const berry = '#9f1745';
const teal = '#296b63';
const ochre = '#e9ad56';

function MailBird() {
  return (
    <g stroke={ink} strokeWidth="2.1">
      {/* Far wing, forked tail, then the warm breast behind the near wing. */}
      <path d="M68 65C52 48 42 22 46 8q10 6 17 18C60 14 60 6 63 0c12 11 21 25 26 44l8 12Z" fill="#78a898" />
      <path d="M60 64C38 60 12 52 1 54c4 9 15 16 28 21l-24-1c8 12 26 18 52 16Z" fill={teal} />
      <path d="M35 69c17-15 34-17 50-21 14-4 16-21 31-24 16-4 28 6 28 20 0 13-10 21-22 25-9 22-27 32-55 27-17-4-27-13-32-27Z" fill="#568d7f" />
      <path d="M77 94q13-3 22-18c6-11 13-17 27-19l16-7c-2 9-9 15-20 19-8 20-22 29-45 25Z" fill="#f3c376" stroke="none" />
      <path d="M86 61C67 44 43 31 21 26c3 9 12 19 22 26-8-3-17-6-27-6 8 15 26 27 47 30-8 1-13 4-17 6 22 5 36-3 46-16" fill="#85b3a1" />
      <path d="M34 36q18 21 44 28M30 52q17 12 33 15m-9 8 12-2" fill="none" stroke={teal} strokeWidth="2.3" />
      <path d="m143 40 16 6-18 6Z" fill={ochre} />
      <circle cx="133" cy="39" r="3.1" fill={ink} stroke="none" />
      <path d="m127 46 2 1m3-1 2 .5" fill="none" stroke="#e9ba80" strokeWidth="2.5" />
      <path d="M104 26c-4-9-2-15 5-15 0-7 11-11 20-6 6 3 8 9 8 14l-20 12Z" fill={berry} />
      <path d="M105 25q15-13 33-10l7 3q-18 2-33 13Z" fill="#cf6380" />
      <path d="m82 97-4 7-5-1m23-9-3 7-5 1" fill="none" />
      <g transform="translate(154 46) rotate(13)">
        <path d="m0 0 39 2-1 26-40-2Z" fill={paper} />
        <path d="m0 1 18 15L38 3M0 24l13-10m24 11L24 15" fill="none" strokeWidth="1.4" />
      </g>
    </g>
  );
}

function LetterBox() {
  return (
    <g stroke={ink} strokeWidth="1.9">
      <path d="m13 65 24-1-.8 36-25 1Z" fill="#be8c5f" />
      <path d="m19 73-.8 20m10-25-1 18" fill="none" stroke="#885e4d" strokeWidth="1.5" />
      <path d="M0 16Q-.5 2 15 1L48 0q13 1 15 17l1 48-64 3Z" fill="#bf4461" />
      <path d="M48 1q14 0 15 16l1 48-12 2-.5-50Q51 7 44 2Z" fill={berry} />
      <path d="M-2 20q23 0 54-2l-.4-6-53 1.8Z" fill="#dd7e87" />
      <path d="m8 25 35-1 .2 5.5-35 1Z" fill={ink} />
      <path d="m8 37 34-1 .5 17-35 1Z" fill="#ffe5b8" />
      <g fill="none" stroke={berry} strokeWidth="2.3">
        <path d="m14 49-.2-8q8-2 7 2-.2 3-6 3m10-4c-3 3-2 8 1 7 4 0 4-8 1-8Zm12-2c-5-1-7 4-3 5 5 1 3 5-2 4" />
      </g>
      <path d="m2 61 46-1m9-36 .5 15" fill="none" stroke="#e48e96" strokeWidth="1.6" />
    </g>
  );
}

/** A pocket postcard: a club courier carrying a letter to the village postbox. */
export function ClubPostcardArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 266" width="420" height="266" className={className} aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-5 211 133)">
        <path d="m32 26 357 1 1 209-358 2Z" fill="#f1d5a0" stroke="#9e8669" strokeWidth="1.4" />
        <path d="m40 228 338-1m-334-5 208 .3" fill="none" stroke="#c5a77b" strokeWidth="1.2" />
      </g>
      <g transform="rotate(3 210 132)">
        <path d="m25 24 368-1 2 216-369 2Z" fill="#fff5db" stroke={ink} strokeWidth="1.8" />
        <svg x="37" y="35" width="345" height="171" viewBox="0 0 345 171" overflow="hidden">
          <rect width="345" height="171" fill="#c6e2d5" />
          <g fill="#fff4d9"><path d="M-7 29q9-9 17-6C13 9 29 8 35 17q14-6 22 6l7 6Z" /><path d="M171 30q4-6 10-5c1-9 13-13 18-5 8-1 12 4 15 8Z" /></g>
          <path d="M250 12c15-2 25 6 26 18s-8 24-22 24c-13 1-25-6-25-21 0-12 8-20 21-21Z" fill="#edb95c" />
          <path d="m227 15-6-4m31-6V0m29 20 7-3m-4 27 6 3m-56 8-5 5" fill="none" stroke="#ce9546" strokeWidth="2" />
          <path d="M-6 112q32-33 75-21t65 5c33-18 56-40 87-31 24 6 45 29 71 19s38-17 61-13v83H-6Z" fill="#92baa5" />
          <path d="M-7 120q72-26 148-8c56 14 118-29 211-20v81H-7Z" fill="#729f8c" />
          <g fill="#ead7a8" stroke="#527e71" strokeWidth="1.1">
            <path d="m2 111 1-15 13-10 14 10-1 14Zm34-4 1-12 10-8 10 8-.5 11Z" />
            <path d="m0 96 15-13 17 12-3 2-14-10-12 11Zm34-1 12-10 13 9-2 2-11-7-10 8Z" fill="#aa6d5b" />
            <path d="m12 110 .2-9 5-.5.1 9m26-3 .3-6 4-.2v6" fill="#527e71" />
          </g>
          <path d="M-7 136c50-27 92-23 146-10 61 16 112-10 212-17v66H-7Z" fill="#d7d498" />
          <path d="M128 172c25-10 73-20 102-31 22-8 8-12-4-14 41 1 49 8 30 16-17 8-43 16-68 29Z" fill="#f6dfad" />
          <g transform="translate(45 16) rotate(-6 90 55)"><MailBird /></g>
          <g transform="translate(242 66) rotate(-2 26 58)"><LetterBox /></g>
          <g stroke={teal} strokeWidth="1.8" fill="#518c77">
            <path d="M10 165q14-29 14-48m-6 28c-8-1-12-6-13-13 8 1 12 5 13 13Zm4-13c-4-6-5-11-3-17 6 4 6 10 3 17Zm-7 21c4-9 9-13 17-14-2 8-8 13-17 14Z" />
            <path d="M314 166q14-20 17-42m-7 26c-8-3-11-8-10-14 7 2 10 7 10 14Zm3-10c1-10 6-15 14-18-1 9-6 15-14 18Zm-7 18c4-7 12-10 18-9-3 7-10 10-18 9Z" />
          </g>
          <path d="m37 157 1-5 3 4 4-7m49-12 4-1m-35 25 6-2m154 1 6-1m46 2 3-5 2 4 4-6m15-27 4-1" fill="none" stroke="#66836a" strokeWidth="1.6" />
          <path d="m8 65 25 5M4 74l20 5m3-24 12 4" fill="none" stroke={teal} strokeWidth="1.5" />
        </svg>
        <path d="m37 35 345-.5.5 171-345 .5Z" fill="none" stroke={ink} strokeWidth="1.5" />
        {/* Hand-lettered “Hello!” and the address rules on the paper margin. */}
        <g fill="none" stroke={berry} strokeWidth="2.4" transform="translate(47 211)">
          <path d="M0 16 4 1m9-.4L9 17M3 9l8-.8m4 5c8-1 10-7 5-6-6 1-7 15 4 8m1-4C38-1 34-5 30 1c-4 6-8 22 2 14m1-3c12-11 11-18 6-12-5 7-9 22 1 15m8-8c-6-1-10 10-4 10 5 0 9-10 4-10Zm11-5-3 10m-1 4v.3" />
        </g>
        <path d="m128 223 102-.4m-99 5 65-.2" fill="none" stroke="#baa58a" strokeWidth="1.3" />
        <g transform="translate(359 224)" fill="none" stroke={teal} strokeWidth="1.3">
          <circle r="9" /><path d="M-6 0h12m-10 3h8m-24-5h8m-11 4h11" />
        </g>
      </g>
      <g transform="rotate(-9 109 23)">
        <path d="m71 10 75 1-2 3 1 3-2 3 1 3-2 3 1 4-73-1 2-4-1-3 2-3-1-3 2-3Z" fill="#e5bc73" opacity=".9" />
        <path d="m80 16 53 1m-44 5 37 .5" fill="none" stroke="#bb914e" strokeWidth="1.1" opacity=".7" />
      </g>
    </svg>
  );
}
