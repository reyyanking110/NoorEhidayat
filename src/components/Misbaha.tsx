import React, { useId } from 'react';
import { getCircularStrand } from '../utils/tasbeehLogic';
import type { TasbeehBeadMode } from '../types';

interface MisbahaProps {
  beadMode: TasbeehBeadMode;
  count: number;
  disabled: boolean;
  label: string;
  onCount: () => void;
}

/** A closed cord with individually keyed beads and a single moving thumb gap. */
export const Misbaha: React.FC<MisbahaProps> = ({ beadMode, count, disabled, label, onCount }) => {
  const id = useId().replace(/:/g, '');
  const { beads } = getCircularStrand(beadMode, count);
  const radius = 132;
  const beadRadius = beadMode <= 34 ? 10.5 : 4.05;

  return (
    <button type="button" onClick={onCount} disabled={disabled} aria-label={label}
      className="w-full max-w-[340px] rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-gold)] disabled:cursor-not-allowed touch-manipulation">
      <svg viewBox="0 0 340 400" className="w-full h-auto" aria-hidden="true">
        <defs>
          <radialGradient id={`${id}-stone`} cx="30%" cy="23%" r="75%">
            <stop offset="0" stopColor="#92bfa7" /><stop offset=".18" stopColor="#3d8268" />
            <stop offset=".52" stopColor="#174f3f" /><stop offset=".82" stopColor="#092c25" /><stop offset="1" stopColor="#061b18" />
          </radialGradient>
          <linearGradient id={`${id}-gold`} x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="#5a401e" /><stop offset=".35" stopColor="#d9bd78" /><stop offset=".6" stopColor="#ad8948" /><stop offset="1" stopColor="#50361a" />
          </linearGradient>
          <linearGradient id={`${id}-tassel`} x1="0" x2="1" y1="0" y2="0">
            <stop stopColor="#34261c" /><stop offset=".45" stopColor="#88673a" /><stop offset="1" stopColor="#34251b" />
          </linearGradient>
          <filter id={`${id}-shadow`} x="-60%" y="-60%" width="220%" height="240%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        {/* A thin threaded cord remains visible between beads. */}
        <circle cx="170" cy="149" r={radius} fill="none" stroke="#090f0e" strokeOpacity=".35" strokeWidth="3" transform="translate(1 2)" />
        <circle cx="170" cy="149" r={radius} fill="none" stroke="#927448" strokeWidth="1.5" />
        {beads.map((bead) => {
          const angle = (bead.slot / (beadMode + 1)) * Math.PI * 2 - Math.PI / 2;
          const x = 170 + radius * Math.cos(angle);
          const y = 149 + radius * Math.sin(angle);
          return (
            <g key={bead.index}>
              <circle cx={x + 1} cy={y + 2} r={beadRadius * 1.02} fill="#000" opacity=".42" filter={`url(#${id}-shadow)`}
                style={{ transition: 'cx 180ms ease-out, cy 180ms ease-out' }} />
              <circle data-bead-index={bead.index} data-slot={bead.slot} cx={x} cy={y} r={beadRadius}
                fill={`url(#${id}-${bead.separator ? 'gold' : 'stone'})`} stroke={bead.separator ? `url(#${id}-gold)` : '#102f27'}
                strokeWidth={bead.separator ? (beadMode <= 34 ? 2.1 : 1.2) : .65}
                style={{ transition: 'cx 180ms ease-out, cy 180ms ease-out' }} />
            </g>
          );
        })}
        {/* Fixed terminal (imam) bead, ferrules and tied silk tassel. */}
        <path d="M170 280 L170 290" stroke="#a78a58" strokeWidth="2" />
        <ellipse cx="171" cy="307" rx="9" ry="20" fill="#000" opacity=".3" filter={`url(#${id}-shadow)`} />
        <path d="M170 289 C178 292 180 298 178 307 C177 317 174 322 170 325 C166 322 163 317 162 307 C160 298 162 292 170 289Z" fill={`url(#${id}-stone)`} stroke={`url(#${id}-gold)`} strokeWidth="1.5" />
        <path d="M164 296 Q170 299 176 296 M163 316 Q170 319 177 316" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2" />
        <path d="M170 325 L170 331" stroke="#b3935d" strokeWidth="2" />
        <path d="M163 333 Q170 329 177 333 L180 343 Q170 347 160 343Z" fill={`url(#${id}-gold)`} />
        <path d="M161 344 Q160 360 153 385 Q170 391 187 385 Q180 360 179 344Z" fill={`url(#${id}-tassel)`} stroke="#6d5230" strokeWidth=".7" />
        {[-12, -8, -4, 0, 4, 8, 12].map((offset) => (
          <path key={offset} d={`M${170 + offset * .55} 346 Q${170 + offset * .75} 365 ${170 + offset} 384`} fill="none" stroke={offset % 8 === 0 ? '#b0935f' : '#4a3724'} strokeOpacity=".75" strokeWidth=".8" />
        ))}
        <path d="M160 344 Q170 347 180 344" fill="none" stroke="#d0aa66" strokeWidth="1.4" />
      </svg>
    </button>
  );
};
