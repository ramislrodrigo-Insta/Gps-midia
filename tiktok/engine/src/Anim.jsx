// Cenas animadas com metáfora visual: bolo fatiado, balança, relógio e moedas.
// Mais o carimbo (stamp) e as partículas de fundo. Tempos ("at") em segundos dentro da cena;
// "cue": "palavra" vira "at" (narrate.py / cues.py).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {LAYER} from './Visual.jsx';

const ANTON = 'AntonLocal';
const INTER = 'InterLocal';
const C = {y: '#F7B731', w: '#FFFFFF', mute: '#9FB0CC', red: '#FF5A5A', green: '#3DDC84', bg2: '#071226', plate: '#13233F', line: '#D7E0EE'};
const tone = (t) => (t === 'good' ? C.green : t === 'bad' ? C.red : t === 'y' ? C.y : t === 'mute' ? C.mute : C.w);
const brl = (v, dec) => {
  const d = dec ?? (Math.abs(v % 1) > 0.001 ? 2 : 0);
  return 'R$ ' + v.toLocaleString('pt-BR', {minimumFractionDigits: d, maximumFractionDigits: d});
};

const Rich = ({text}) => text.split(/(\*[^*]+\*|_[^_]+_|\+[^+]+\+)/g).filter(Boolean).map((p, i) => {
  if (p.startsWith('*')) return <span key={i} style={{color: C.y}}>{p.slice(1, -1)}</span>;
  if (p.startsWith('_')) return <span key={i} style={{color: C.red}}>{p.slice(1, -1)}</span>;
  if (p.startsWith('+')) return <span key={i} style={{color: C.green}}>{p.slice(1, -1)}</span>;
  return <span key={i}>{p}</span>;
});

// 0→1 com mola a partir de "at" (s). at ausente = 0.
const useSpring = (at, cfg) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - Math.round((at || 0) * fps), fps, config: cfg || {damping: 15, stiffness: 120, mass: 0.7}});
};
// 0→1 linear com easing entre at e at+dur (s)
const useRamp = (at, dur) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return interpolate(f / fps, [at || 0, (at || 0) + (dur || 1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3)});
};

const Title = ({s}) => {
  const g = useSpring(0, {damping: 14, stiffness: 160, mass: 0.6});
  if (!s.title) return null;
  return (
    <div style={{position: 'absolute', top: 205, left: 60, right: 60, textAlign: 'center', opacity: Math.min(1, g * 1.5), transform: `translateY(${(1 - g) * 30}px)`}}>
      <div style={{fontFamily: ANTON, color: C.w, fontSize: s.titleSize || 84, lineHeight: 1.04, textTransform: 'uppercase'}}><Rich text={s.title} /></div>
      {s.sub && <div style={{fontFamily: INTER, fontWeight: 700, color: C.y, fontSize: 40, marginTop: 8}}><Rich text={s.sub} /></div>}
    </div>
  );
};

// ---------------------------------------------------------------- Carimbo
// s.stamp = {text, at|cue, tone, y}
export const Stamp = ({st}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const g = spring({frame: f - Math.round((st.at || 0) * fps), fps, config: {damping: 9, stiffness: 180, mass: 0.6}});
  if (g < 0.01) return null;
  const col = tone(st.tone || 'bad');
  return (
    <div style={{position: 'absolute', top: st.y || 1120, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{transform: `rotate(-7deg) scale(${2.2 - 1.2 * g})`, opacity: Math.min(1, g * 1.6), border: `6px solid ${col}`, borderRadius: 22, padding: '6px 30px', fontFamily: ANTON, fontSize: 64, color: col, textTransform: 'uppercase', background: 'rgba(7,18,38,0.75)', letterSpacing: 1}}>{st.text}</div>
    </div>
  );
};

// ---------------------------------------------------------------- Partículas (granulado)
const rnd = (i) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const SPR = ['#F7B731', '#FF8A5B', '#3DDC84', '#8FA6C8', '#FF7AA8', '#FFFFFF'];
export const Particles = ({n = 34}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const x0 = rnd(i) * 1080, y0 = rnd(i + 99) * 1920;
        const sp = 0.35 + rnd(i + 7) * 0.7;
        const y = (y0 + f * sp) % 1980 - 30;
        const x = x0 + Math.sin(f / 40 + i) * 14;
        const rot = rnd(i + 3) * 180 + f * (rnd(i + 5) - 0.5) * 2;
        return <rect key={i} x={x} y={y} width="16" height="5" rx="2.5" fill={SPR[i % SPR.length]} opacity={0.16 + rnd(i + 11) * 0.14} transform={`rotate(${rot} ${x + 8} ${y + 2.5})`} />;
      })}
    </svg>
  );
};

// ---------------------------------------------------------------- Bolo fatiado
// s = {type:'cake', title, sub, total, slices:[{label, value, kind, at|cue}], rest:{label, tone, at|cue}}
const arc = (cx, cy, r, a0, a1) => {
  if (a1 - a0 >= 359.99) a1 = a0 + 359.99;
  const p = (a) => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`;
};
export const Cake = ({s}) => {
  const f = useCurrentFrame();
  const CX = 540, CY = 660, R = 235;
  const total = s.total;
  const gs = s.slices.map((sl) => useSpring(sl.at)); // eslint-disable-line react-hooks/rules-of-hooks
  const restG = useSpring(s.rest ? s.rest.at : 99);
  const pop = useSpring(0, {damping: 12, stiffness: 140, mass: 0.6});
  let a = 0;
  const geo = s.slices.map((sl, i) => {
    const span = (sl.value / total) * 360;
    const g = {a0: a, a1: a + span * Math.min(1, gs[i] * 1.15), full: a + span, g: gs[i]};
    a += span;
    return g;
  });
  const used = s.slices.reduce((acc, sl, i) => acc + sl.value * Math.min(1, gs[i]), 0);
  const left = Math.max(0, total - used);
  const restTone = tone(s.rest && s.rest.tone ? s.rest.tone : left / total < 0.1 ? 'bad' : 'good');
  const wob = Math.sin(f / 9) * 1.2;
  return (
    <AbsoluteFill>
      <Title s={s} />
      <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0}}>
        <g transform={`translate(${CX} ${CY}) scale(${0.7 + 0.3 * pop}) translate(${-CX} ${-CY})`}>
          <ellipse cx={CX} cy={CY + 18} rx={R + 40} ry={R + 40} fill={C.plate} stroke="#2C4268" strokeWidth="6" />
          <circle cx={CX} cy={CY} r={R} fill="#B9774A" />
          <circle cx={CX} cy={CY} r={R - 22} fill="#F3D9B1" />
          {Array.from({length: 40}).map((_, i) => {
            const rr = (R - 40) * Math.sqrt(rnd(i + 200)), aa = rnd(i + 300) * Math.PI * 2;
            const x = CX + rr * Math.cos(aa), y = CY + rr * Math.sin(aa);
            return <rect key={i} x={x} y={y} width="16" height="5" rx="2.5" fill={SPR[i % 5]} transform={`rotate(${rnd(i + 400) * 180} ${x} ${y})`} />;
          })}
          {geo.map((g, i) => g.g > 0.01 && (
            <g key={i}>
              <path d={arc(CX, CY, R + 1, g.a0, g.a1)} fill={C.plate} />
              {(() => {
                const mid = ((g.a0 + g.a1) / 2 - 90) * Math.PI / 180;
                const off = 34 * Math.min(1, g.g);
                const dx = Math.cos(mid) * off, dy = Math.sin(mid) * off;
                const col = LAYER[s.slices[i].kind] || C.y;
                return (
                  <g transform={`translate(${dx} ${dy + wob * (i % 2 ? 1 : -1)})`}>
                    <path d={arc(CX, CY, R, g.a0, g.a1)} fill={col} stroke={C.bg2} strokeWidth="5" />
                    {g.a1 - g.a0 > 24 && (
                      <text x={CX + Math.cos(mid) * R * 0.62} y={CY + Math.sin(mid) * R * 0.62 + 16} textAnchor="middle" fontFamily={ANTON} fontSize="46" fill={C.bg2} opacity={Math.min(1, g.g * 1.5)}>{brl(s.slices[i].value).replace('R$ ', '')}</text>
                    )}
                  </g>
                );
              })()}
            </g>
          ))}
        </g>
      </svg>
      {/* legenda das fatias */}
      <div style={{position: 'absolute', top: CY + R + 60, left: 110, right: 110}}>
        {s.slices.map((sl, i) => gs[i] > 0.02 && (
          <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: Math.min(1, gs[i] * 1.5), transform: `translateX(${(1 - Math.min(1, gs[i])) * 60}px)`, marginBottom: 6}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <div style={{width: 26, height: 26, borderRadius: 13, background: LAYER[sl.kind] || C.y, marginRight: 18}} />
              <div style={{fontFamily: INTER, fontWeight: 700, color: C.line, fontSize: 36}}>{sl.label}</div>
            </div>
            <div style={{fontFamily: ANTON, color: LAYER[sl.kind] || C.y, fontSize: 46}}>− {brl(sl.value)}</div>
          </div>
        ))}
      </div>
      {/* o que sobra */}
      {s.showPrice && <div style={{position: 'absolute', top: 205 + (s.sub ? 150 : 100), left: 0, right: 0, textAlign: 'center'}}>
        <div style={{display: 'inline-block', fontFamily: INTER, fontWeight: 800, fontSize: 34, color: C.mute}}>{s.priceLabel || 'preço'} <span style={{fontFamily: ANTON, color: C.w, fontSize: 44}}>{brl(total)}</span></div>
      </div>}
      {s.rest && restG > 0.02 && (
        <div style={{position: 'absolute', top: CY - 70, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, restG * 1.5), transform: `scale(${0.6 + 0.4 * restG})`}}>
          <div style={{display: 'inline-block', background: 'rgba(7,18,38,0.88)', border: `5px solid ${restTone}`, borderRadius: 24, padding: '6px 30px'}}>
            <div style={{fontFamily: INTER, fontWeight: 800, color: restTone, fontSize: 32}}>{s.rest.label || 'sobra'}</div>
            <div style={{fontFamily: ANTON, color: restTone, fontSize: 82, lineHeight: 1}}>{brl(Math.round(left * 100) / 100)}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Balança
// s = {type:'scale', title, sub, left:{label, value, tone, at|cue}, right:{...}, note}
const Weight = ({x, y, h, col, g}) => {
  const n = Math.max(1, Math.round(h / 34));
  return (
    <g opacity={Math.min(1, g * 2)}>
      {Array.from({length: n}).map((_, i) => {
        const gi = Math.min(1, Math.max(0, g * n - i));
        const yy = y - (i + 1) * 34 - (1 - gi) * 220;
        return gi > 0 && (
          <g key={i}>
            <ellipse cx={x} cy={yy + 26} rx="92" ry="18" fill="#000" opacity="0.25" />
            <rect x={x - 92} y={yy + 4} width="184" height="22" fill={col} opacity="0.75" />
            <ellipse cx={x} cy={yy + 26} rx="92" ry="18" fill={col} opacity="0.75" />
            <ellipse cx={x} cy={yy + 4} rx="92" ry="18" fill={col} />
            <ellipse cx={x} cy={yy + 4} rx="60" ry="10" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
          </g>
        );
      })}
    </g>
  );
};
export const Scale = ({s}) => {
  const PX = 540, PY = 540, L = 330;
  const gl = useSpring(s.left.at), gr = useSpring(s.right.at);
  const lv = s.left.value * Math.min(1, gl), rv = s.right.value * Math.min(1, gr);
  const mx = Math.max(s.left.value, s.right.value);
  const tiltTarget = Math.max(-1, Math.min(1, ((rv - lv) / mx) * 2.5)) * 13;
  const tg = useSpring(Math.max(s.left.at || 0, s.right.at || 0) + 0.2, {damping: 7, stiffness: 70, mass: 0.9});
  const ang = tiltTarget * Math.min(1.15, tg) * (Math.min(gl, gr) > 0.5 ? 1 : 0.35);
  const rad = ang * Math.PI / 180;
  const ends = [-1, 1].map((d) => ({x: PX + d * L * Math.cos(rad), y: PY + d * L * Math.sin(rad)}));
  const HANG = 250;
  const sides = [s.left, s.right];
  const gg = [gl, gr];
  const win = s.right.value > s.left.value ? 1 : 0;
  const maxH = 210;
  return (
    <AbsoluteFill>
      <Title s={s} />
      <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0}}>
        <rect x={PX - 14} y={PY} width="28" height={560} rx="10" fill="#4A5F86" />
        <path d={`M ${PX - 170} ${PY + 590} L ${PX + 170} ${PY + 590} L ${PX + 120} ${PY + 540} L ${PX - 120} ${PY + 540} Z`} fill="#4A5F86" />
        <g>
          <line x1={ends[0].x} y1={ends[0].y} x2={ends[1].x} y2={ends[1].y} stroke="#C9D6EA" strokeWidth="16" strokeLinecap="round" />
          <circle cx={PX} cy={PY} r="26" fill={C.y} />
        </g>
        {ends.map((e, i) => {
          const col = tone(sides[i].tone || (i === win ? 'good' : 'bad'));
          const py = e.y + HANG;
          return (
            <g key={i}>
              <line x1={e.x} y1={e.y} x2={e.x - 120} y2={py} stroke="#9FB0CC" strokeWidth="4" />
              <line x1={e.x} y1={e.y} x2={e.x + 120} y2={py} stroke="#9FB0CC" strokeWidth="4" />
              <Weight x={e.x} y={py} h={(sides[i].value / mx) * maxH} col={col} g={gg[i]} />
              <path d={`M ${e.x - 140} ${py} Q ${e.x} ${py + 70} ${e.x + 140} ${py} Z`} fill="#C9D6EA" />
            </g>
          );
        })}
      </svg>
      {ends.map((e, i) => {
        const col = tone(sides[i].tone || (i === win ? 'good' : 'bad'));
        const v = i ? rv : lv;
        return (
          <div key={'t' + i} style={{position: 'absolute', left: e.x - 210, width: 420, top: e.y + HANG + 60, textAlign: 'center', opacity: Math.min(1, gg[i] * 1.5)}}>
            <div style={{fontFamily: INTER, fontWeight: 800, color: C.line, fontSize: 36, lineHeight: 1.1}}>{sides[i].label}</div>
            <div style={{fontFamily: ANTON, color: col, fontSize: 76, lineHeight: 1.05}}>{brl(Math.round(v))}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Relógio
// s = {type:'clock', title, sub, hours, at, spin, hoursLabel, rate, moneyLabel, moneyTone, flame, result:{label, value, tone, at|cue}}
export const Clock = ({s}) => {
  const f = useCurrentFrame();
  const CX = 540, CY = 640, R = 215;
  const p = useRamp(s.at ?? 0.3, s.spin || 2.4);
  const pop = useSpring(0, {damping: 12, stiffness: 140, mass: 0.6});
  const h = (s.hours || 1) * p;
  const minA = h * 360, hourA = h * 30;
  const resG = useSpring(s.result ? s.result.at : 99);
  const money = (s.rate || 0) * h;
  const hand = (a, len, w, col) => {
    const r = (a - 90) * Math.PI / 180;
    return <line x1={CX} y1={CY} x2={CX + Math.cos(r) * len} y2={CY + Math.sin(r) * len} stroke={col} strokeWidth={w} strokeLinecap="round" />;
  };
  const fl = 1 + Math.sin(f / 3) * 0.08;
  return (
    <AbsoluteFill>
      <Title s={s} />
      <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0}}>
        <g transform={`translate(${CX} ${CY}) scale(${0.7 + 0.3 * pop}) translate(${-CX} ${-CY})`}>
          <circle cx={CX} cy={CY} r={R + 26} fill={C.plate} stroke="#2C4268" strokeWidth="8" />
          <circle cx={CX} cy={CY} r={R} fill="#F4F7FC" />
          {/* setor das horas já passadas na volta atual */}
          {p > 0 && p < 1 && <path d={arc(CX, CY, R - 6, 0, (minA % 360) || 0.01)} fill={C.y} opacity="0.35" />}
          {Array.from({length: 12}).map((_, i) => {
            const r = (i * 30 - 90) * Math.PI / 180;
            return <line key={i} x1={CX + Math.cos(r) * (R - 14)} y1={CY + Math.sin(r) * (R - 14)} x2={CX + Math.cos(r) * (R - (i % 3 ? 34 : 50))} y2={CY + Math.sin(r) * (R - (i % 3 ? 34 : 50))} stroke="#22324F" strokeWidth={i % 3 ? 6 : 10} strokeLinecap="round" />;
          })}
          {hand(hourA, R * 0.5, 16, '#22324F')}
          {hand(minA, R * 0.78, 9, C.red)}
          <circle cx={CX} cy={CY} r="16" fill={C.red} />
          <rect x={CX - 30} y={CY - R - 60} width="60" height="26" rx="8" fill="#4A5F86" />
          {s.flame && (
            <g transform={`translate(${CX + R - 10} ${CY + R - 40}) scale(${fl})`}>
              <path d="M 0 -95 C 40 -45 60 -10 50 25 C 40 60 -40 60 -50 25 C -60 -10 -30 -35 -10 -70 C -5 -40 10 -35 0 -95 Z" fill="#FF8A5B" />
              <path d="M 0 -40 C 20 -15 30 5 22 25 C 15 42 -15 42 -22 25 C -30 5 -12 -10 0 -40 Z" fill={C.y} />
            </g>
          )}
        </g>
      </svg>
      <div style={{position: 'absolute', top: CY + R + 50, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: ANTON, color: C.w, fontSize: 96, lineHeight: 1}}>{(s.hoursFmt === 'min' ? Math.round(h * 60) + ' min' : (Math.round(h * 10) / 10).toLocaleString('pt-BR')) + (s.hoursFmt === 'min' ? '' : ' ' + (s.hoursLabel || 'horas'))}</div>
        {s.rate !== undefined && <div style={{fontFamily: INTER, fontWeight: 800, color: tone(s.moneyTone || 'y'), fontSize: 50, marginTop: 10}}>{s.moneyLabel ? s.moneyLabel + ' ' : ''}{brl(Math.round(money * 100) / 100, 2)}</div>}
      </div>
      {s.result && resG > 0.02 && (
        <div style={{position: 'absolute', top: CY + R + (s.rate !== undefined ? 230 : 170), left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, resG * 1.5), transform: `scale(${0.6 + 0.4 * resG})`}}>
          <span style={{fontFamily: INTER, fontWeight: 800, fontSize: 44, color: C.line}}>{s.result.label} </span>
          <span style={{fontFamily: ANTON, fontSize: 70, color: tone(s.result.tone || 'bad')}}>{s.result.value}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Moedas
// modo "drain": s = {type:'coins', mode:'drain', title, sub, stackLabel, sinkLabel, value, prefix, at, count, post, tone}
// modo "stacks": s = {type:'coins', mode:'stacks', title, sub, stacks:[{label, value, display, tone, at|cue}], note}
const Coin = ({x, y, col = C.y, o = 1}) => (
  <g opacity={o}>
    <rect x={x - 78} y={y} width="156" height="20" fill="#B9821C" />
    <ellipse cx={x} cy={y + 20} rx="78" ry="16" fill="#B9821C" />
    <ellipse cx={x} cy={y} rx="78" ry="16" fill={col} />
    <ellipse cx={x} cy={y} rx="50" ry="9" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
  </g>
);
export const Coins = ({s}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (s.mode === 'stacks') {
    const gs = s.stacks.map((st) => useSpring(st.at, {damping: 18, stiffness: 90, mass: 0.8})); // eslint-disable-line react-hooks/rules-of-hooks
    const mx = Math.max(...s.stacks.map((st) => st.value));
    const n = s.stacks.length;
    const BASE = 1060, MAXN = 22, STEP = 20;
    return (
      <AbsoluteFill>
        <Title s={s} />
        <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0}}>
          {s.stacks.map((st, i) => {
            const x = 540 + (i - (n - 1) / 2) * 300;
            const cnt = Math.max(1, Math.round((st.value / mx) * MAXN));
            const shown = cnt * Math.min(1, gs[i]);
            return Array.from({length: cnt}).map((_, k) => {
              const gi = Math.min(1, Math.max(0, shown - k));
              if (gi <= 0) return null;
              return <Coin key={i + '-' + k} x={x} y={BASE - k * STEP - (1 - gi) * 120} o={gi} col={st.tone === 'y' ? '#FFD25A' : C.y} />;
            });
          })}
        </svg>
        {s.stacks.map((st, i) => {
          const x = 540 + (i - (n - 1) / 2) * 300;
          const cnt = Math.max(1, Math.round((st.value / mx) * MAXN));
          const top = BASE - cnt * STEP - 130;
          return (
            <div key={i} style={{position: 'absolute', left: x - 150, width: 300, textAlign: 'center', opacity: Math.min(1, gs[i] * 1.5)}}>
              <div style={{position: 'absolute', top, width: 300, fontFamily: ANTON, color: tone(st.tone || 'w'), fontSize: 54}}>{st.display || brl(st.value)}</div>
              <div style={{position: 'absolute', top: BASE + 50, width: 300, fontFamily: INTER, fontWeight: 800, color: C.line, fontSize: 34, lineHeight: 1.1}}>{st.label}</div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  }
  // drain
  const at = s.at ?? 0.4, dur = s.count || 2.6;
  const p = useRamp(at, dur);
  const N = 12, BASE = 1010, STEP = 20, SX = 330, KX = 760, KY = 980;
  const t = f / fps;
  const val = (s.value || 0) * p;
  const fl = 1 + Math.sin(f / 3) * 0.08;
  return (
    <AbsoluteFill>
      <Title s={s} />
      {s.pre && <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center', fontFamily: INTER, fontWeight: 800, color: C.w, fontSize: 50}}><Rich text={s.pre} /></div>}
      <svg width="1080" height="1920" style={{position: 'absolute', top: 0, left: 0}}>
        {/* buraco/chama que engole as moedas */}
        <g transform={`translate(${KX} ${KY}) scale(${fl * 1.5})`}>
          <path d="M 0 -95 C 40 -45 60 -10 50 25 C 40 60 -40 60 -50 25 C -60 -10 -30 -35 -10 -70 C -5 -40 10 -35 0 -95 Z" fill="#FF8A5B" />
          <path d="M 0 -40 C 20 -15 30 5 22 25 C 15 42 -15 42 -22 25 C -30 5 -12 -10 0 -40 Z" fill={C.y} />
        </g>
        {Array.from({length: N}).map((_, k) => {
          // moedas de cima saem primeiro
          const idx = N - 1 - k;
          const KEEP = 3;
          if (k >= N - KEEP) return <Coin key={k} x={SX} y={BASE - idx * STEP} />;
          const leave = at + (k / (N - KEEP)) * dur;
          const q = interpolate(t, [leave, leave + 0.55], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          if (q >= 1) return null;
          const x0 = SX, y0 = BASE - idx * STEP;
          const x = x0 + (KX - x0) * q;
          const y = y0 + (KY - 40 - y0) * q - Math.sin(q * Math.PI) * 260;
          return <Coin key={k} x={x} y={y} o={1 - q * 0.6} />;
        })}
      </svg>
      <div style={{position: 'absolute', top: BASE + 60, left: SX - 160, width: 320, textAlign: 'center', fontFamily: INTER, fontWeight: 800, color: C.line, fontSize: 36}}>{s.stackLabel || 'seu lucro'}</div>
      <div style={{position: 'absolute', top: KY + 110, left: KX - 160, width: 320, textAlign: 'center', fontFamily: INTER, fontWeight: 800, color: '#FF8A5B', fontSize: 36}}>{s.sinkLabel || ''}</div>
      <div style={{position: 'absolute', top: 440, left: 0, right: 0, textAlign: 'center', fontFamily: ANTON, color: tone(s.tone || 'bad'), fontSize: 180, lineHeight: 1}}>
        − {(s.prefix || '')}{val.toLocaleString('pt-BR', {minimumFractionDigits: s.dec || 0, maximumFractionDigits: s.dec || 0})}
      </div>
      {s.post && p > 0.98 && <div style={{position: 'absolute', top: 650, left: 60, right: 60, textAlign: 'center', fontFamily: INTER, fontWeight: 700, color: C.mute, fontSize: 46, lineHeight: 1.25, whiteSpace: 'pre-line', opacity: interpolate(t, [at + dur, at + dur + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}><Rich text={s.post} /></div>}
    </AbsoluteFill>
  );
};
