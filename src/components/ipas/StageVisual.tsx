import type { ReactNode, SVGProps } from 'react';
import type { IpasVisual } from '../../domain/ipas/curriculum';

const ink = '#184c40';

function Eye({ x, y }: { x: number; y: number }) {
  return <><circle cx={x} cy={y} r="4" fill="white" /><circle cx={x + 1} cy={y} r="2" fill={ink} /></>;
}

function Tadpole({ legs }: { legs?: boolean }) {
  return <>
    {legs && <path d="m59 47-10 13h-8m24-10 4 13h8" fill="none" stroke={ink} strokeWidth="3.5" />}
    <path d="M59 32Q88 29 99 15Q98 43 70 48" fill="#91d5a3" />
    <ellipse cx="52" cy="42" rx="20" ry="15" fill="#3d9c75" />
    <Eye x={44} y={39} />
  </>;
}

function Frog({ young }: { young?: boolean }) {
  return <>
    {young && <path d="M77 54Q100 51 105 35Q109 61 82 67" fill="#91d5a3" />}
    <path d="M43 48Q18 47 23 65q5 8 26 2m28-19q25-1 20 17-5 8-26 2" fill="#53aa76" />
    <ellipse cx="60" cy="54" rx="29" ry="17" fill="#91d578" />
    <path d="M37 38c0-12 14-18 21-6h4c7-12 21-6 21 6 8 19-54 19-46 0Z" fill="#68bf79" />
    <Eye x={47} y={35} /><Eye x={73} y={35} />
    <path d="M53 44q7 5 14 0m-19 9-6 11m30-11 6 11" fill="none" stroke={ink} strokeWidth="2.5" />
  </>;
}

function Cricket({ adult }: { adult?: boolean }) {
  return <>
    <path d="m70 46 11-19 10 30h12m-39-9-9 13h-9m5-17-19 15h-8m21-25Q32 18 21 18m23 13Q43 17 32 13" fill="none" stroke="#38695a" strokeWidth="3" />
    <ellipse cx="67" cy="42" rx="26" ry="11" fill={adult ? '#66a883' : '#93c397'} />
    {adult && <path d="M52 38q19-12 44 7-23 9-44-7Z" fill="#2d765e" />}
    <circle cx="43" cy="38" r="11" fill="#4b9975" /><Eye x={40} y={36} />
  </>;
}

function BeeCell({ shape }: { shape: 'egg' | 'larva' | 'pupa' }) {
  return <>
    <path d="M60 12 87 27V57L60 72 33 57V27Z" fill="#fadc8a" stroke="#c59133" strokeWidth="3" />
    {shape === 'egg' && <ellipse cx="60" cy="42" rx="5" ry="13" fill="#fffaf0" transform="rotate(24 60 42)" />}
    {shape === 'larva' && <path d="M71 33q-13-10-22 3t8 16q12 1 13-8" fill="none" stroke="#fff8e5" strokeWidth="9" />}
    {shape === 'pupa' && <path d="M59 26q15 0 10 15 8 12-9 19-17-7-9-19-5-15 8-15Z" fill="#fffae6" stroke="#d1a864" strokeWidth="2" />}
  </>;
}

const artwork: Record<IpasVisual, ReactNode> = {
  egg: <><path d="M22 49Q58 20 97 38 68 71 22 49Z" fill="#78cb9e" /><path d="M22 49q34 1 64-10" fill="none" stroke="#328064" strokeWidth="2.5" /><ellipse cx="62" cy="33" rx="11" ry="15" fill="#fffaf0" stroke="#8db59a" strokeWidth="2" /></>,
  whale: <><path d="M17 47q6-22 35-18 17 1 33 13l5-11q3-5 12-6l2 14 10 7q-8 10-22 4Q61 75 29 63 16 57 17 47Z" fill="#548fc3" /><path d="M26 57Q52 70 79 54 58 75 29 63Z" fill="#b8e2ef" /><path d="M48 53q16-1 12 9-7 7-12-9Z" fill="#2c628c" /><Eye x={35} y={44} /><path d="M47 21q0-7-6-9m7 9q2-7 8-8" fill="none" stroke="#468fb3" strokeWidth="2.5" /></>,
  duck: <><path d="M46 63v7h-8m21-7 2 7h8" fill="none" stroke="#a85b26" strokeWidth="3" /><path d="M24 46q14 9 37-1 0-23 16-23 15 0 15 12L105 39l-15 7q-4 24-35 22-23 0-31-22Z" fill="#efb954" /><path d="m91 34 15 5-15 7Z" fill="#dd8a3e" /><path d="M42 52q12-5 28 0-10 13-28 0Z" fill="#db9b40" /><Eye x={82} y={33} /></>,
  fish: <><path d="M65 43 98 24q2 20-9 29l9 14-34-16Z" fill="#ec9c67" /><ellipse cx="49" cy="45" rx="26" ry="15" fill="#69b9b3" /><path d="M44 44q11-10 19 1-9 9-19-1Z" fill="#2a877c" /><Eye x={34} y={42} /><path d="M35 58q12 4 29-1" fill="none" stroke="#378c86" strokeWidth="2" /></>,
  caterpillar: <><path d="M18 60q40-19 85-9-30 20-85 9Z" fill="#9ed6a1" /><path d="m38 55-3 5m14-5-2 6m14-9v6" fill="none" stroke={ink} strokeWidth="2.5" /><circle cx="38" cy="48" r="9" fill="#77af44" /><circle cx="51" cy="45" r="11" fill="#84bd4c" /><circle cx="64" cy="41" r="11" fill="#a0cc59" /><circle cx="78" cy="37" r="13" fill="#70ac46" /><Eye x={82} y={34} /><path d="m74 25-3-9m12 9 4-8" fill="none" stroke={ink} strokeWidth="2" /></>,
  pupa: <><path d="M24 19q36 4 67-2" fill="none" stroke="#796750" strokeWidth="5" /><path d="M58 22q-5 11 6 17 17 11-2 33-15-10-17-24-2-15 13-26Z" fill="#86b963" /><path d="M49 44q14 5 19 17m-20-8 14 9" fill="none" stroke="#578746" strokeWidth="2" /></>,
  butterfly: <><path d="M59 42Q31 10 18 19 7 31 37 49q-22 2-17 15 10 15 39-14m2-8Q89 10 102 19q11 12-19 30 22 2 17 15-10 15-39-14" fill="#efa853" stroke="#a8573a" strokeWidth="2.4" /><path d="m27 28 25 17m41-17L68 45M29 62l23-10m39 10L68 52" fill="none" stroke="#fff0b9" strokeWidth="3.5" /><path d="M60 36v24m-1-24q-3-9-7-10m9 10q3-9 7-10" fill="none" stroke="#663f38" strokeWidth="3" /></>,
  'bee-egg': <BeeCell shape="egg" />,
  'bee-larva': <BeeCell shape="larva" />,
  'bee-pupa': <BeeCell shape="pupa" />,
  bee: <><path d="M55 37q-20-31-26-17-5 15 25 23m5-8q9-30 20-18 7 11-16 25" fill="#b8e6ed" stroke="#6ba6bc" strokeWidth="2" /><ellipse cx="62" cy="49" rx="26" ry="14" fill="#edb94c" /><path d="M48 38q-5 10 0 21m11-23q-3 14 3 26m10-25q-3 14 3 22" fill="none" stroke="#594631" strokeWidth="4.5" /><circle cx="84" cy="46" r="10" fill="#edb94c" /><Eye x={87} y={43} /><path d="m85 36 4-8m-10 9-2-7" stroke="#594631" strokeWidth="2.5" /></>,
  'frog-eggs': <><path d="M19 58q37-13 81 0m-72 7q28-8 60 0" fill="none" stroke="#8ec8d8" strokeWidth="3" />{[[39, 42], [53, 36], [68, 42], [56, 51], [78, 50], [42, 55]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="9" fill="#c3e7e4" stroke="#75b6a7" strokeWidth="1.5" /><circle cx={x} cy={y} r="3.5" fill={ink} /></g>)}</>,
  tadpole: <Tadpole />,
  'tadpole-legs': <Tadpole legs />,
  froglet: <Frog young />,
  frog: <Frog />,
  'cricket-nymph': <Cricket />,
  cricket: <Cricket adult />,
};

type StageVisualProps = { visual: IpasVisual } & Pick<SVGProps<SVGSVGElement>, 'className' | 'x' | 'y' | 'width' | 'height'>;

export function StageVisual({ visual, ...layout }: StageVisualProps) {
  return <svg viewBox="0 0 120 80" {...layout} aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">{artwork[visual]}</svg>;
}
