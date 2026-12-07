import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F, Pill, Star, fade, pop, slideUp} from './common';

const TAGS = ['Payments', 'APIs', 'Knowledge bases', 'EN · ES · PT'];

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const role = 'Technical Writer';
  const typed = role.slice(0, Math.max(0, Math.floor((f - 62) / 2.4)));
  const zoom = interpolate(f, [0, durationInFrames], [1, 1.12]);
  const out = interpolate(f, [durationInFrames - 14, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.rosa, fontFamily: F, opacity: out}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '75% 40%'}}>
        <Img src={staticFile('portada.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '74% center', opacity: fade(f, 0, 24)}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(90deg, ${C.rosa}f2 0%, ${C.rosa}cc 36%, ${C.rosa}1f 64%, transparent 100%)`}} />
      <Star size={90} fill={C.mostaza} x={1090} y={90} delay={30} />
      <Star size={56} fill={C.menta} x={1170} y={330} delay={42} spin={-0.8} />
      <Star size={70} fill={C.chicle} x={940} y={560} delay={54} />
      <div style={{position: 'absolute', left: 90, top: 150, color: C.ciruela}}>
        <div style={{fontSize: 22, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: fade(f, 6)}}>Portfolio | 2026</div>
        {['Alejandra', 'Patiño'].map((w, i) => (
          <div key={w} style={{fontSize: 148, fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em', textShadow: `5px 6px 0 ${C.rosaClaro}`, transform: `translateY(${slideUp(f, 14 + i * 8, 90)}px)`, opacity: fade(f, 14 + i * 8, 10)}}>{w}</div>
        ))}
        <div style={{marginTop: 18, fontSize: 52, fontWeight: 800, color: C.coral, height: 66, textShadow: '2px 3px 0 rgba(255,255,255,.6)'}}>
          {typed}
          <span style={{display: 'inline-block', width: 5, height: 46, background: C.ciruela, marginLeft: 6, verticalAlign: -6, opacity: Math.floor(f / 8) % 2 ? 0 : 1}} />
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 30, flexWrap: 'wrap', maxWidth: 820}}>
          {TAGS.map((t, i) => (
            <div key={t} style={{transform: `scale(${pop(f, fps, 110 + i * 9)})`, transformOrigin: 'left center'}}>
              <Pill style={{fontSize: 24, padding: '8px 22px'}} bg={[C.mostaza, C.menta, C.crema, C.chicle][i]}>{t}</Pill>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
