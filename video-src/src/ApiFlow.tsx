import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, F, MONO, Pill, Star, fade, pop} from './common';

type Sc = {title: string; req: string[]; code: string; badge: string; ok: boolean; res: string[]; note: string; color: string};
const SCENES: Sc[] = [
  {title: '1 · Create', req: ['POST /v1/payment_intents', 'amount=2000', 'currency=usd'], code: '200', badge: 'requires_payment_method', ok: true, res: ['"id": "pi_3Example"', '"status": "requires_payment_method"', '"latest_charge": null'], note: 'The payment exists, but no card is attached yet.', color: C.mostaza},
  {title: '2 · Confirm', req: ['POST /v1/payment_intents/', '  pi_3Example/confirm', 'payment_method=pm_card_visa'], code: '200', badge: 'succeeded', ok: true, res: ['"status": "succeeded"', '"amount_received": 2000', '"latest_charge": "ch_3Example"'], note: 'Save latest_charge: you need it to refund.', color: C.menta},
  {title: '3 · Decline', req: ['POST /v1/payment_intents/', '  pi_3Example/confirm', 'payment_method=', '  pm_card_visa_chargeDeclined'], code: '402', badge: 'card_declined', ok: false, res: ['"type": "card_error"', '"code": "card_declined"', '"decline_code": "generic_decline"'], note: 'Read type, then code, then decline_code.', color: '#f0a3a3'},
  {title: '4 · Refund', req: ['POST /v1/refunds', 'payment_intent=pi_3Example', 'amount=500'], code: '200', badge: 'succeeded', ok: true, res: ['"object": "refund"', '"amount": 500', '"status": "succeeded"'], note: 'Partial refund: $5.00 of $20.00.', color: C.chicle}
];
const D = 90;

const Code: React.FC<{lines: string[]; frame: number; start: number; cps?: number; accent: string}> = ({lines, frame, start, cps = 1.6, accent}) => {
  let left = Math.max(0, Math.floor((frame - start) * cps * 1.0));
  return (
    <div style={{fontFamily: MONO, fontSize: 21, lineHeight: 1.65, color: C.crema}}>
      {lines.map((l, i) => {
        const take = Math.min(l.length, left);
        left = Math.max(0, left - l.length);
        const isFirst = i === 0 && /^(POST|GET)/.test(l);
        return <div key={i} style={{whiteSpace: 'pre', color: isFirst ? accent : C.crema, minHeight: 34}}>{l.slice(0, take)}</div>;
      })}
    </div>
  );
};

const Scene: React.FC<{sc: Sc; idx: number}> = ({sc, idx}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const packet = interpolate(f, [26, 46], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const back = interpolate(f, [46, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const panel = (w: number): React.CSSProperties => ({width: w, height: 300, background: '#2c1d30', border: `4px solid ${C.crema}`, borderRadius: 24, padding: '22px 26px', boxShadow: `8px 9px 0 ${C.coral}`});
  return (
    <AbsoluteFill style={{opacity: interpolate(f, [0, 8, D - 8, D], [0, 1, 1, 0])}}>
      <div style={{position: 'absolute', left: 80, top: 160, display: 'flex', alignItems: 'center', gap: 26}}>
        <div style={panel(520)}>
          <div style={{fontFamily: F, fontWeight: 800, letterSpacing: '.16em', fontSize: 15, color: sc.color, marginBottom: 12}}>REQUEST</div>
          <Code lines={sc.req} frame={f} start={4} cps={2} accent={sc.color} />
        </div>
        <div style={{width: 80, height: 10, position: 'relative'}}>
          <div style={{position: 'absolute', inset: '4px 0', background: C.crema, opacity: .35, borderRadius: 4}} />
          <div style={{position: 'absolute', top: -13, left: `${(packet - back) * 100 - 20}%`, width: 36, height: 36, borderRadius: 10, background: sc.color, border: `3px solid ${C.crema}`, opacity: packet > 0 && back < 1 ? 1 : 0, transform: 'rotate(45deg)'}} />
        </div>
        <div style={panel(520)}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
            <div style={{fontFamily: F, fontWeight: 800, letterSpacing: '.16em', fontSize: 15, color: sc.color}}>RESPONSE</div>
            <div style={{transform: `scale(${pop(f, fps, 44)})`}}>
              <div style={{fontFamily: F, fontWeight: 800, fontSize: 20, padding: '6px 16px', borderRadius: 99, background: sc.ok ? C.menta : '#f0a3a3', color: C.ciruela}}>HTTP {sc.code}</div>
            </div>
          </div>
          <Code lines={sc.res} frame={f} start={46} cps={3.4} accent={sc.color} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 80, top: 520, display: 'flex', alignItems: 'center', gap: 22, opacity: fade(f, 58), transform: `translateY(${interpolate(f, [58, 72], [20, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`}}>
        <Pill bg={sc.color} style={{fontSize: 30}}>{sc.badge}</Pill>
        <div style={{fontFamily: F, color: C.crema, fontSize: 30, fontWeight: 600, maxWidth: 700}}>{sc.note}</div>
      </div>
    </AbsoluteFill>
  );
};

export const ApiFlow: React.FC = () => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const idx = Math.min(SCENES.length - 1, Math.floor(f / D));
  return (
    <AbsoluteFill style={{background: C.ciruela, fontFamily: F}}>
      <Star size={70} fill={C.mostaza} x={1130} y={50} delay={4} />
      <Star size={44} fill={C.menta} x={1150} y={452} delay={14} spin={-0.7} />
      <div style={{position: 'absolute', left: 80, top: 52, color: C.crema}}>
        <div style={{fontSize: 18, fontWeight: 800, letterSpacing: '.22em', color: C.mostaza}}>PORTFOLIO SAMPLE · SANDBOX ONLY</div>
        <div style={{fontSize: 52, fontWeight: 800, letterSpacing: '-.02em', marginTop: 6, opacity: fade(f, 0, 14)}}>Anatomy of a card payment</div>
      </div>
      {SCENES.map((s, i) => (
        <Sequence key={i} from={i * D} durationInFrames={D}><Scene sc={s} idx={i} /></Sequence>
      ))}
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 58, display: 'flex', gap: 14}}>
        {SCENES.map((s, i) => (
          <div key={i} style={{flex: 1}}>
            <div style={{height: 12, borderRadius: 99, background: 'rgba(247,238,234,.22)', overflow: 'hidden', border: `2px solid ${C.crema}`}}>
              <div style={{height: '100%', width: `${Math.max(0, Math.min(1, (f - i * D) / D)) * 100}%`, background: s.color}} />
            </div>
            <div style={{color: C.crema, fontWeight: 800, fontSize: 18, marginTop: 8, opacity: idx === i ? 1 : 0.55}}>{s.title}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
