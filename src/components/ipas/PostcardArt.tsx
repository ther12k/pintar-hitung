import type { IpasVisual } from '../../domain/ipas/curriculum';
import { StampFrame } from '../ui/SubjectArt';
import { StageVisual } from './StageVisual';

export function IpasAnimalStamp({ visual, className }: { visual: IpasVisual; className?: string }) {
  return (
    <StampFrame sky="#dcebd9" className={className} picture={<>
      <circle cx="49" cy="14" r="7" fill="#efd08a" />
      <path d="M-2 53q17-11 37-2t31-4v19H-2Z" fill="#b2cfb2" />
      <StageVisual visual={visual} x={-4} y={8} width={72} height={48} />
    </>} />
  );
}

/** The catalog art follows the same four stages shown in the butterfly lesson. */
export function IpasPostcardArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 266" width="420" height="266" className={className} aria-hidden="true" focusable="false" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-5 211 133)">
        <path d="m32 26 357 1 1 209-358 2Z" fill="#f1d5a0" stroke="#9e8669" strokeWidth="1.4" />
        <path d="m40 228 338-1m-334-5 208 .3" fill="none" stroke="#c5a77b" strokeWidth="1.2" />
      </g>
      <g transform="rotate(2 210 132)">
        <path d="m25 24 368-1 2 216-369 2Z" fill="#fff5db" stroke="var(--club-ink)" strokeWidth="1.8" />
        <svg x="37" y="35" width="345" height="171" viewBox="0 0 345 171" overflow="hidden">
          <rect width="345" height="171" fill="#dcebd9" />
          <circle cx="301" cy="40" r="24" fill="#f6d893" />
          <path d="M-4 125q35-24 83-14t90-11q60-35 115-17 35 12 65-6v97H-4Z" fill="#bdd5ba" />
          <path d="M-3 153q34-15 78-10t79-6q61-22 112-12t82-4v53H-3Z" fill="#98bc9f" />
          <path d="M20 151q-7-21-20-26m14 18q3-20-7-27m13 32q7-13 15-15M319 165q16-22 16-47m-4 27q-15-4-18-16 13 1 18 16Zm4-13q10-13 20-13-5 11-20 13Z" fill="none" stroke="var(--club-teal)" strokeWidth="1.8" />
          <g fill="#fff5d9">
            <circle cx="51" cy="109" r="31" />
            <circle cx="124" cy="81" r="34" />
            <circle cx="195" cy="101" r="31" />
          </g>
          <circle cx="274" cy="67" r="46" fill="#fae9ba" />
          <g fill="none" stroke="var(--club-teal)" strokeWidth="1.6">
            <path d="m80 102 12-9m65-2 9 4m55-13 12-8" strokeDasharray="2 3" />
            <path d="m86 91 7 1-1 7m69-9 6 6-7 2m67-26 7 1-2 7" />
          </g>
          <StageVisual visual="egg" x={9} y={80} width={84} height={56} />
          <StageVisual visual="caterpillar" x={76} y={49} width={96} height={64} />
          <StageVisual visual="pupa" x={152} y={71} width={86} height={57.3} />
          <StageVisual visual="butterfly" x={207} y={20} width={134} height={89.3} />
          <g fill="var(--club-teal)">
            <circle cx="51" cy="140" r="12" /><circle cx="124" cy="115" r="12" />
            <circle cx="195" cy="133" r="12" /><circle cx="274" cy="112" r="12" />
          </g>
          <g fill="var(--club-paper)" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="22" fontWeight="700">
            <text x="51" y="147">1</text><text x="124" y="122">2</text>
            <text x="195" y="140">3</text><text x="274" y="119">4</text>
          </g>
          <g fill="none" stroke="#fff5d9" strokeWidth="1.6">
            <path d="M22 38v10m-5-5h10m118-23v8m-4-4h8m165 62v8m-4-4h8" />
            <path d="M68 154q17-3 31 0m133 3q19-5 36-2" />
          </g>
        </svg>
        <path d="m37 35 345-.5.5 171-345 .5Z" fill="none" stroke="var(--club-ink)" strokeWidth="1.5" />
        <text x="47" y="228" fontFamily="'Bricolage Grotesque', sans-serif" fontSize="22" fontWeight="800" fill="var(--club-berry)">Siklus hidup kupu-kupu</text>
        <g transform="translate(359 224)" fill="none" stroke="var(--club-teal)" strokeWidth="1.3">
          <circle r="9" /><path d="M-4 3q0-7 8-7 1 8-8 7m-16-5h8m-10 5h10" />
        </g>
      </g>
    </svg>
  );
}
