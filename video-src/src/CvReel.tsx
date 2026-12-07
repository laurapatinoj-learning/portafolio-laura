import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, F, Pill, Star, fade, pop} from './common';

const JOBS = [
  {n: 'Support', a: 2021, b: 2022, c: C.naranja},
  {n: 'Quality Analyst', a: 2022, b: 2025, c: C.menta},
  {n: 'Technical Writer', a: 2025, b: 2026.95, c: C.mostaza}
];
const SKILLS = ['Payments', 'JSON & HTTP', 'SQL', 'Confluence', 'ReadMe', 'Postman', 'Markdown', 'Git / GitHub', 'Jira', 'Lucidchart'];

const Count: React.FC<{to: number; from: number; suffix?: string; label: string; color: string; text?: string}> = ({to, from, suffix = '', label, color, text}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const v = Math.round(interpolate(f, [from, from + 40], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  return (
    <div style={{width: 340, background: C.crema, border: `4px solid ${C.ciruela}`, borderRadius: 26, padding: '22px 26px', boxShadow: `8px 9px 0 ${C.ciruela}`, transform: `scale(${pop(f, fps, from - 6)})`}}>
      <div style={{fontSize: 96, fontWeight: 800, lineHeight: 1, color}}>{text ?? `${v}${suffix}`}</div>
      <div style={{fontSize: 22, fontWeight: 700, marginTop: 8, color: C.ciruela, lineHeight: 1.25}}>{label}</div>
    </div>
  );
};

export const CvReel: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const out = interpolate(f, [durationInFrames - 12, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  const T0 = 2021, T1 = 2027, W = 1100;
  return (
    <AbsoluteFill style={{background: C.rosa, fontFamily: F, opacity: out}}>
      <Star size={80} fill={C.mostaza} x={1120} y={44} delay={6} />
      <Star size={50} fill={C.chicle} x={1170} y={560} delay={20} spin={-0.6} />
      <div style={{position: 'absolute', left: 90, top: 48, color: C.ciruela}}>
        <div style={{fontSize: 18, fontWeight: 800, letterSpacing: '.22em', opacity: fade(f, 0)}}>RÉSUMÉ IN MOTION</div>
        <div style={{fontSize: 60, fontWeight: 800, letterSpacing: '-.02em', opacity: fade(f, 4)}}>Payments docs, four years in</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 165, display: 'flex', gap: 34}}>
        <Count to={4} suffix="+" from={14} label="years in payments operations & documentation" color={C.coral} />
        <Count to={6} from={26} label="content authors led, Knowledge Author Program" color={C.ciruela} />
        <Count to={1} text="C1" from={38} label="English level · native Spanish · learning Portuguese" color={C.coral} />
      </div>
      <div style={{position: 'absolute', left: 90, top: 462}}>
        <div style={{width: W, height: 60, position: 'relative'}}>
          {JOBS.map((j, i) => {
            const left = ((j.a - T0) / (T1 - T0)) * W;
            const full = ((j.b - j.a) / (T1 - T0)) * W;
            const grow = interpolate(f, [90 + i * 22, 90 + i * 22 + 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
            return (
              <div key={j.n} style={{position: 'absolute', left, top: 0, width: full * grow - 6, height: 56, background: j.c, border: `4px solid ${C.ciruela}`, borderRadius: 18, boxShadow: `4px 5px 0 ${C.ciruela}`, overflow: 'hidden', display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 22, fontWeight: 800, color: C.ciruela, whiteSpace: 'nowrap'}}>{full * grow > 150 ? j.n : ''}</div>
            );
          })}
        </div>
        <div style={{width: W, borderTop: `4px dashed ${C.ciruela}`, marginTop: 14, position: 'relative', height: 30, fontSize: 18, fontWeight: 800, color: C.ciruela}}>
          {[2021, 2022, 2023, 2024, 2025, 2026].map((y) => (
            <span key={y} style={{position: 'absolute', left: ((y - T0) / (T1 - T0)) * W, top: 6}}>{y}</span>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 608, display: 'flex', flexWrap: 'wrap', gap: 12, width: 1100}}>
        {SKILLS.map((s, i) => (
          <div key={s} style={{transform: `scale(${pop(f, fps, 170 + i * 5)})`}}>
            <Pill style={{fontSize: 20, padding: '6px 18px'}} bg={[C.mostaza, C.menta, C.crema, C.chicle, C.naranja][i % 5]}>{s}</Pill>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
