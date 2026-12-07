import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

export const C = {rosa: '#dfb1b3', rosaClaro: '#f1d4d4', coral: '#cd686c', ciruela: '#45304a', ciruela2: '#563c5c', crema: '#f7eeea', mostaza: '#e8c35a', menta: '#bfe8d3', naranja: '#f2a272', chicle: '#f5b6d0'};
export const F = 'Inter, "Inter Display", Arial, sans-serif';
export const MONO = '"DejaVu Sans Mono", Menlo, monospace';

export const starPts = (R: number, r: number, n = 5) => {
  const p: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const rad = i % 2 ? r : R;
    p.push(`${(Math.cos(a) * rad).toFixed(1)},${(Math.sin(a) * rad).toFixed(1)}`);
  }
  return p.join(' ');
};

export const Star: React.FC<{size: number; fill: string; x: number; y: number; delay?: number; spin?: number; float?: number}> = ({size, fill, x, y, delay = 0, spin = 0.6, float = 12}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {damping: 9, stiffness: 120}});
  return (
    <svg viewBox="-100 -100 200 200" style={{position: 'absolute', left: x, top: y + Math.sin((f + delay * 3) / 18) * float, width: size, height: size, transform: `scale(${s}) rotate(${f * spin}deg)`, overflow: 'visible'}}>
      <polygon points={starPts(88, 42)} fill={fill} stroke={C.ciruela} strokeWidth={7} strokeLinejoin="round" />
    </svg>
  );
};

export const pop = (frame: number, fps: number, delay: number) => spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 140}});
export const fade = (frame: number, from: number, dur = 12) => interpolate(frame, [from, from + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
export const slideUp = (frame: number, from: number, dist = 40) => interpolate(frame, [from, from + 16], [dist, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

export const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string; style?: React.CSSProperties}> = ({children, bg = C.crema, color = C.ciruela, style}) => (
  <div style={{display: 'inline-block', background: bg, color, border: `4px solid ${C.ciruela}`, borderRadius: 99, padding: '10px 26px', fontFamily: F, fontWeight: 800, boxShadow: `6px 7px 0 ${C.ciruela}`, ...style}}>{children}</div>
);
