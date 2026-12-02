import { useId, type ReactNode } from 'react';
import type { EnglishDialogueTurn } from '../../domain/english/curriculum';

const ink = '#3f1d2b';
const rose = '#be123c';

function Eye({ x, y }: { x: number; y: number }) {
  return <><circle cx={x} cy={y} r="3.4" fill="white" /><circle cx={x + 0.8} cy={y} r="1.8" fill={ink} /></>;
}

interface KidProps {
  skin: string;
  hair: string;
  shirt: string;
  hairStyle: 'cap' | 'buns';
  headphones?: boolean;
  wave?: 'left' | 'right';
}

/** Anak dari pinggang ke atas dalam kotak 60×80. */
function Kid({ skin, hair, shirt, hairStyle, headphones, wave }: KidProps) {
  return <>
    {wave === 'left' && <><path d="M12 68q-13-3-12-24" fill="none" stroke={shirt} strokeWidth="9" strokeLinecap="round" /><circle cx="0" cy="42" r="5.5" fill={skin} /></>}
    {wave === 'right' && <><path d="M48 68q13-3 12-24" fill="none" stroke={shirt} strokeWidth="9" strokeLinecap="round" /><circle cx="60" cy="42" r="5.5" fill={skin} /></>}
    <path d="M6 80c0-17 10-26 24-26s24 9 24 26Z" fill={shirt} />
    <rect x="26" y="44" width="8" height="10" fill={skin} />
    <circle cx="30" cy="32" r="17" fill={skin} />
    {hairStyle === 'buns' && <><circle cx="12" cy="18" r="6.5" fill={hair} /><circle cx="48" cy="18" r="6.5" fill={hair} /></>}
    <path d="M13 32a17 17 0 0 1 34 0q-7-7-17-4-10-3-17 4Z" fill={hair} />
    <Eye x={23} y={34} /><Eye x={37} y={34} />
    <circle cx="19" cy="40" r="2.4" fill={rose} opacity=".3" /><circle cx="41" cy="40" r="2.4" fill={rose} opacity=".3" />
    <path d="M24 41q6 6 12 0" fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
    {headphones && <><path d="M11 31a19 19 0 0 1 38 0" fill="none" stroke={rose} strokeWidth="4" strokeLinecap="round" /><rect x="7" y="27" width="8" height="13" rx="4" fill={rose} /><rect x="45" y="27" width="8" height="13" rx="4" fill={rose} /></>}
  </>;
}

const host = { skin: '#f4c7a1', hair: '#2b2118', shirt: '#14b8a6', hairStyle: 'cap' as const, headphones: true };
const guest = { skin: '#b07a4f', hair: '#141414', shirt: '#fbbf24', hairStyle: 'buns' as const };

export type PodcastScene = 'wave' | 'hello' | 'meet' | 'age';

const scenes: Record<PodcastScene, ReactNode> = {
  wave: <g transform="translate(28 0)"><Kid {...host} wave="right" /></g>,
  hello: <g transform="translate(32 0)"><Kid {...guest} wave="left" /></g>,
  meet: <>
    <g transform="translate(6 22) scale(.7)"><Kid {...host} /></g>
    <g transform="translate(66 22) scale(.7)"><Kid {...guest} /></g>
    <path d="M55 56c-9-6-12-13-6-17 3-2 6 0 6 3 0-3 3-5 6-3 6 4 3 11-6 17Z" fill={rose} />
  </>,
  age: <>
    <g transform="translate(4 0)"><Kid {...guest} /></g>
    <g transform="rotate(-8 92 52)">
      <rect x="74" y="30" width="36" height="44" rx="7" fill="#fff" stroke="#f1d4da" strokeWidth="2" />
      <text x="92" y="63" textAnchor="middle" fontFamily="'Bricolage Grotesque', sans-serif" fontSize="28" fontWeight="800" fill="#9f1239">8</text>
      <circle cx="76" cy="70" r="5" fill={guest.skin} />
    </g>
  </>,
};

export function PodcastArt({ scene, className }: { scene: PodcastScene; className?: string }) {
  return <svg viewBox="0 0 120 80" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">{scenes[scene]}</svg>;
}

export function SpeakerAvatar({ speaker, className }: { speaker: EnglishDialogueTurn['speaker']; className?: string }) {
  const clip = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isHost = speaker === 'Host';
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <defs><clipPath id={clip}><circle cx="30" cy="30" r="30" /></clipPath></defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="60" height="60" fill={isHost ? '#ffe4e6' : '#fef3c7'} />
        <g transform="translate(0 4)"><Kid {...(isHost ? host : guest)} /></g>
      </g>
    </svg>
  );
}
