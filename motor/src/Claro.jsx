// Estilo "claro" (referências do Rodrigo, 01/12/2026: referencias/estilo-2026-12/).
// Fundo claro com grade/pontos, personagem ilustrada, telas reais (WhatsApp, cupom, app),
// adesivos, legenda karaokê em balão branco, selo GPS do Preço fixo e cartão final.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Audio, staticFile} from 'remotion';
import './fonts.css';
import './fonts2.css';

const FPS = 30;
const K = {
  ink: '#2A1A20', mute: '#8C7F86', pink: '#D63A6E', pinkSoft: '#F6D3DE', green: '#1E9E57', red: '#E0393E',
  y: '#F7C531', card: '#FFFFFF', wa: '#0B5D4F', waMe: '#D8FDD2', navy: '#14213D', cream: '#FFF6EC', brown: '#5B2B2E',
};
const BG = {
  rosa: {base: '#FBE3EA', line: 'rgba(214,58,110,0.08)', kind: 'grid'},
  creme: {base: '#ECE6DC', line: 'rgba(60,40,30,0.10)', kind: 'dots'},
  blush: {base: '#FBEDEF', line: 'rgba(214,58,110,0.12)', kind: 'dots'},
  branco: {base: '#F5F7FB', line: 'rgba(20,33,61,0.07)', kind: 'grid'},
};
const HEAVY = 'ArchivoBlackLocal', INTER = 'InterLocal', MONO = 'MonoLocal', SERIF = 'SerifLocal';

const sp = (f, d = 0, cfg = {}) => spring({frame: f - d, fps: FPS, config: {damping: 13, stiffness: 160, mass: 0.6, ...cfg}});
const norm = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// tempo (s) de um elemento: "at" explícito, ou a palavra "cue" da fala da cena, ou o padrão
export const atOf = (s, o, def = 0) => {
  if (o && o.at !== undefined) return o.at;
  if (o && o.cue && s.words) {
    const c = norm(o.cue);
    const w = s.words.find((x) => norm(x.w).startsWith(c));
    if (w) return Math.max(0, w.s - 0.12);
  }
  return def;
};
const fr = (t) => Math.round(t * FPS);

// *texto* = cor de destaque (rosa), _texto_ = vermelho, +texto+ = verde
const Rich = ({text, accent = K.pink}) => (text || '').split(/(\*[^*]+\*|_[^_]+_|\+[^+]+\+)/g).filter(Boolean).map((p, i) =>
  p.startsWith('*') ? <span key={i} style={{color: accent}}>{p.slice(1, -1)}</span>
  : p.startsWith('_') ? <span key={i} style={{color: K.red}}>{p.slice(1, -1)}</span>
  : p.startsWith('+') ? <span key={i} style={{color: K.green}}>{p.slice(1, -1)}</span>
  : <span key={i}>{p}</span>);
const tone = (t) => (t === 'bad' ? K.red : t === 'good' ? K.green : t === 'pink' ? K.pink : K.ink);

const Pop = ({at = 0, children, style, from = 0.6}) => {
  const f = useCurrentFrame();
  const p = sp(f, fr(at));
  if (f < fr(at)) return null;
  return <div style={{opacity: Math.min(1, p * 1.6), transform: `scale(${from + (1 - from) * p})`, ...style}}>{children}</div>;
};
const Slide = ({at = 0, children, style, dy = 40}) => {
  const f = useCurrentFrame();
  const p = sp(f, fr(at));
  if (f < fr(at)) return null;
  return <div style={{opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

// ---------------- fundo, selo, legenda ----------------
const Background = ({bg = 'rosa'}) => {
  const B = BG[bg] || BG.rosa;
  const pat = B.kind === 'grid'
    ? {backgroundImage: `linear-gradient(${B.line} 2px, transparent 2px), linear-gradient(90deg, ${B.line} 2px, transparent 2px)`, backgroundSize: '90px 90px'}
    : {backgroundImage: `radial-gradient(${B.line} 3px, transparent 3.5px)`, backgroundSize: '36px 36px'};
  return <AbsoluteFill style={{background: B.base, ...pat}} />;
};

export const Logo = ({label = 'CONFEITARIA', scale = 1}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: K.cream, borderRadius: 26, padding: '22px 36px', boxShadow: '0 10px 30px rgba(90,40,50,0.18)', transform: `scale(${scale})`}}>
    <svg width="96" height="110" viewBox="0 0 96 110">
      <path d="M48 106 C30 80 6 62 6 40 C6 18 25 4 48 4 C71 4 90 18 90 40 C90 62 66 80 48 106 Z" fill="none" stroke={K.pink} strokeWidth="7" />
      <path d="M28 52 L33 74 L63 74 L68 52 Z" fill="#E9A15C" stroke={K.brown} strokeWidth="2.5" />
      <path d="M26 52 C22 36 36 28 48 30 C60 28 74 36 70 52 Z" fill="#F6B6C8" stroke={K.brown} strokeWidth="2.5" />
      <path d="M48 30 C44 22 38 22 38 17 C38 12 46 12 48 17 C50 12 58 12 58 17 C58 22 52 22 48 30 Z" fill={K.pink} />
      <g stroke={K.pink} strokeWidth="4" strokeLinecap="round"><line x1="74" y1="10" x2="80" y2="2" /><line x1="82" y1="18" x2="91" y2="13" /></g>
    </svg>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: SERIF, fontSize: 64, color: K.brown, lineHeight: 1, letterSpacing: -1}}>GPS do Preço</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6}}>
        <div style={{width: 40, height: 3, background: K.brown, opacity: 0.5}} />
        <div style={{background: K.pinkSoft, color: K.brown, fontFamily: INTER, fontWeight: 800, fontSize: 20, letterSpacing: 5, padding: '4px 14px', borderRadius: 20}}>{label}</div>
        <div style={{width: 40, height: 3, background: K.brown, opacity: 0.5}} />
      </div>
    </div>
  </div>
);

// legenda karaokê: blocos de até 4 palavras; palavra já falada escura, próxima cinza; números em destaque
const NUMS = 'zero um uma dois duas tres quatro cinco seis sete oito nove dez onze doze treze quatorze catorze quinze dezesseis dezessete dezoito dezenove vinte trinta quarenta cinquenta sessenta setenta oitenta noventa cem cento duzentos trezentos quatrocentos quinhentos mil reais real centavos porcento'.split(' ');
const Karaoke = ({words, hl = []}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!words || !words.length) return null;
  const chunks = [];
  for (let i = 0; i < words.length; i += 4) chunks.push(words.slice(i, i + 4));
  const cur = chunks.find((c, i) => t >= c[0].s - 0.05 && t < (chunks[i + 1] ? chunks[i + 1][0].s - 0.05 : c.at(-1).e + 0.6));
  if (!cur) return null;
  const hls = hl.map(norm);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1110, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#FFFFFF', borderRadius: 22, padding: '14px 30px', boxShadow: '0 8px 26px rgba(60,30,40,0.14)', fontFamily: INTER, fontWeight: 900, fontSize: 60, lineHeight: 1.15, textAlign: 'center', maxWidth: 1000}}>
        {cur.map((w, i) => {
          const said = t >= w.s - 0.04;
          const key = /\d/.test(w.w) || w.w.includes('R$') || NUMS.includes(norm(w.w)) || hls.includes(norm(w.w));
          return <span key={i} style={{color: said ? (key ? K.green : K.ink) : '#9A8F95'}}>{w.w}{i < cur.length - 1 ? ' ' : ''}</span>;
        })}
      </div>
    </div>
  );
};

// adesivo inclinado ("NO CHUTE", "praticamente nada")
const Sticker = ({st, s}) => {
  const f = useCurrentFrame();
  const at = atOf(s, st, 0.5);
  const p = sp(f, fr(at), {damping: 9, stiffness: 220});
  if (f < fr(at)) return null;
  const col = st.color === 'red' ? K.red : st.color === 'pink' ? K.pink : st.color === 'green' ? K.green : K.y;
  const fg = st.color === 'y' || !st.color ? K.ink : '#fff';
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: st.top ?? 420, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{transform: `rotate(${st.rot ?? -6}deg) scale(${0.3 + 0.7 * p})`, background: col, color: fg, fontFamily: HEAVY, fontSize: st.size || 62, textTransform: 'uppercase', padding: '16px 38px', borderRadius: 16, border: `5px solid ${K.ink}`, boxShadow: `8px 8px 0 ${K.ink}`, textAlign: 'center', lineHeight: 1.05, maxWidth: 820}}>
        {st.icon === 'x' && <span style={{marginRight: 14}}>✕</span>}{st.text}
      </div>
    </div>
  );
};

// ---------------- personagem ----------------
const LOOK = {
  ana: {skin: '#8A5536', hair: '#2B1712', band: '#E8558A', shirt: '#F4A7BE', bun: true},
  bia: {skin: '#E8B892', hair: '#6B3B22', band: '#7FC8A9', shirt: '#9FD3C7', bun: false, long: true},
  beto: {skin: '#A86B45', hair: '#161616', band: null, shirt: '#2F3A4A', beard: true},
  cliente: {skin: '#D9A07A', hair: '#3A2A20', band: null, shirt: '#6FA8DC', long: true},
  rafa: {skin: '#6B4226', hair: '#111111', band: null, shirt: '#3E7A5E', beard: false},
  lu: {skin: '#C68863', hair: '#5A3218', band: '#F2B544', shirt: '#F7D08A', bun: true},
};
export const Char = ({who = 'ana', mood = 'neutral', talking = false, scale = 1}) => {
  const f = useCurrentFrame();
  const L = LOOK[who] || LOOK.ana;
  const bob = Math.sin(f / 10) * 4;
  const blink = f % 84 < 4;
  const mouth = talking ? 6 + Math.abs(Math.sin(f / 2.4)) * 14 : 0;
  const ink = '#2A1414';
  const sad = mood === 'sad' || mood === 'tired', happy = mood === 'happy', shock = mood === 'shock';
  return (
    <svg width={480 * scale} height={520 * scale} viewBox="0 0 480 520" style={{transform: `translateY(${bob}px)`, overflow: 'visible'}}>
      <path d="M70 520 C70 400 140 360 240 360 C340 360 410 400 410 520 Z" fill={L.shirt} />
      <rect x="180" y="400" width="120" height="120" rx="14" fill="#FFFFFF" />
      <path d="M240 425 C226 425 216 436 216 449 C216 466 240 488 240 488 C240 488 264 466 264 449 C264 436 254 425 240 425 Z" fill={K.pink} opacity="0.85" /><circle cx="240" cy="449" r="8" fill="#fff" />
      <rect x="214" y="320" width="52" height="60" rx="16" fill={L.skin} />
      {L.long && <path d="M110 210 C100 330 120 380 160 390 L320 390 C360 380 380 330 370 210 Z" fill={L.hair} />}
      {L.bun && <circle cx="240" cy="62" r="46" fill={L.hair} />}
      <ellipse cx="240" cy="210" rx="128" ry="132" fill={L.skin} />
      <ellipse cx="114" cy="222" rx="18" ry="24" fill={L.skin} /><ellipse cx="366" cy="222" rx="18" ry="24" fill={L.skin} />
      <path d="M110 200 C108 110 170 74 240 74 C310 74 372 110 370 200 C340 150 300 132 240 132 C180 132 140 150 110 200 Z" fill={L.hair} />
      {L.band && <path d="M116 168 C150 120 330 120 364 168 L360 186 C330 142 150 142 120 186 Z" fill={L.band} />}
      {L.beard && <path d="M128 240 C140 350 340 350 352 240 C330 300 150 300 128 240 Z" fill={L.hair} />}
      {/* sobrancelhas */}
      <g stroke={ink} strokeWidth="7" strokeLinecap="round" fill="none">
        {sad ? <><path d="M160 168 L205 180" /><path d="M320 168 L275 180" /></>
          : shock ? <><path d="M160 158 Q182 146 205 158" /><path d="M275 158 Q298 146 320 158" /></>
          : <><path d="M162 172 Q184 162 206 170" /><path d="M274 170 Q296 162 318 172" /></>}
      </g>
      {/* olhos */}
      {blink ? <g stroke={ink} strokeWidth="6" strokeLinecap="round"><line x1="166" y1="212" x2="204" y2="212" /><line x1="276" y1="212" x2="314" y2="212" /></g>
        : <g>
          <ellipse cx="185" cy="212" rx="22" ry={shock ? 26 : 20} fill="#fff" /><ellipse cx="295" cy="212" rx="22" ry={shock ? 26 : 20} fill="#fff" />
          <circle cx="187" cy={sad ? 218 : 214} r={shock ? 9 : 11} fill={ink} /><circle cx="297" cy={sad ? 218 : 214} r={shock ? 9 : 11} fill={ink} />
          {mood === 'tired' && <><path d="M163 206 L207 206 L207 196 Q185 190 163 198 Z" fill={L.skin} /><path d="M273 206 L317 206 L317 198 Q295 190 273 196 Z" fill={L.skin} /></>}
        </g>}
      <ellipse cx="150" cy="258" rx="22" ry="13" fill="#F07A8A" opacity="0.45" /><ellipse cx="330" cy="258" rx="22" ry="13" fill="#F07A8A" opacity="0.45" />
      {/* boca */}
      {talking ? <ellipse cx="240" cy="282" rx="24" ry={mouth} fill="#7A2230" />
        : shock ? <ellipse cx="240" cy="288" rx="18" ry="24" fill="#7A2230" />
        : happy ? <path d="M200 268 Q240 318 280 268 Z" fill="#7A2230" />
        : sad ? <path d="M210 292 Q240 268 270 292" stroke="#7A2230" strokeWidth="8" fill="none" strokeLinecap="round" />
        : <path d="M214 278 Q240 294 266 278" stroke="#7A2230" strokeWidth="8" fill="none" strokeLinecap="round" />}
      {mood === 'tired' && <path d="M372 150 C366 166 360 172 366 182 C372 190 384 184 382 172 C380 164 376 158 372 150 Z" fill="#7CC4F0" />}
      {happy && [[60, 120], [420, 110], [400, 300]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + 0.25 * Math.sin(f / 5 + i)})`} d="M0 -24 L6 -6 L24 0 L6 6 L0 24 L-6 6 L-24 0 L-6 -6 Z" fill={K.y} />
      ))}
    </svg>
  );
};

// ---------------- cards ----------------
const Card = ({c, s}) => {
  const f = useCurrentFrame();
  if (c.kind === 'agenda') {
    const n = c.n || 21;
    const at = atOf(s, c, 0.2);
    return (
      <div style={{background: '#fff', borderRadius: 22, overflow: 'hidden', boxShadow: '0 10px 30px rgba(80,30,40,0.14)', width: c.w || 420}}>
        <div style={{background: K.pink, color: '#fff', fontFamily: INTER, fontWeight: 900, fontSize: 30, padding: '8px 20px', textAlign: 'center'}}>{c.title || 'AGENDA CHEIA'}</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, padding: 18}}>
          {Array.from({length: n}).map((_, i) => (
            <div key={i} style={{height: 34, borderRadius: 8, background: f >= fr(at) + i * 2 ? '#F6C9A8' : '#F3EEF0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20}}>{f >= fr(at) + i * 2 ? '🎂' : ''}</div>
          ))}
        </div>
      </div>
    );
  }
  // card de valores: título + linhas + total / número grande
  return (
    <div style={{position: 'relative', background: '#fff', borderRadius: 24, padding: '26px 34px', boxShadow: '0 10px 30px rgba(80,30,40,0.14)', border: c.border ? `4px solid ${tone(c.border)}` : 'none', width: c.w || 520}}>
      {c.badge && <div style={{position: 'absolute', top: -22, right: 24, background: K.navy, color: '#fff', fontFamily: INTER, fontWeight: 800, fontSize: 24, padding: '6px 16px', borderRadius: 20}}>{c.badge}</div>}
      {c.title && <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 32, color: K.mute, marginBottom: 8}}>{c.title}</div>}
      {(c.rows || []).map((r, i) => (
        <Slide key={i} at={atOf(s, r, 0)} dy={16}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: INTER, fontWeight: r.total ? 900 : 700, fontSize: r.total ? 44 : 38, color: tone(r.tone), padding: '6px 0', borderTop: r.total ? '3px dashed #E6DCE0' : 'none', marginTop: r.total ? 8 : 0}}>
            <span>{r.l}</span><span>{r.v}</span>
          </div>
        </Slide>
      ))}
      {c.big && <Pop at={atOf(s, c.big, 0)}><div style={{fontFamily: INTER, fontWeight: 800, fontSize: 30, color: K.mute}}>{c.big.label}</div><div style={{fontFamily: HEAVY, fontSize: c.big.size || 96, color: tone(c.big.tone), lineHeight: 1.05}}>{c.big.value}</div></Pop>}
    </div>
  );
};

// ---------------- cenas ----------------
// manchete gigante + personagem
const Headline = ({s}) => {
  const f = useCurrentFrame();
  const moodNow = (s.moods || []).reduce((m, x) => (f >= fr(atOf(s, x, 0)) ? x.mood : m), s.mood || 'sad');
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center'}}>
        {s.lines.map((l, i) => (
          <div key={i} style={{fontFamily: HEAVY, fontSize: s.size || 92, lineHeight: 1.06, color: K.ink, textTransform: 'uppercase', transform: `scale(${i === 0 ? 1 + (1 - sp(f, 0)) * 0.1 : 1})`}}><Rich text={l} /></div>
        ))}
      </div>
      {s.who !== null && <div style={{position: 'absolute', top: s.charTop ?? 560}}><Char who={s.who || 'ana'} mood={moodNow} scale={s.charScale || 1} /></div>}
    </AbsoluteFill>
  );
};

// personagem + cards em cima
const CharScene = ({s}) => {
  const f = useCurrentFrame();
  const moodNow = (s.moods || []).reduce((m, x) => (f >= fr(atOf(s, x, 0)) ? x.mood : m), s.mood || 'neutral');
  const visible = (s.cards || []).filter((c) => f >= fr(atOf(s, c, 0)) && (c.until === undefined || f < fr(c.until)));
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {s.title && <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontFamily: HEAVY, fontSize: s.titleSize || 72, lineHeight: 1.08, color: K.ink, textTransform: 'uppercase'}}><Rich text={s.title} /></div>}
      <div style={{position: 'absolute', top: s.cardsTop ?? 300, left: 40, right: 40, display: 'flex', justifyContent: 'center', gap: 24, alignItems: 'flex-start'}}>
        {visible.map((c, i) => <Pop key={i} at={atOf(s, c, 0)}><Card c={c} s={s} /></Pop>)}
      </div>
      <div style={{position: 'absolute', top: s.charTop ?? 600}}><Char who={s.who || 'ana'} mood={moodNow} scale={s.charScale || 1} /></div>
    </AbsoluteFill>
  );
};

// cupom fiscal montando linha a linha
const Receipt = ({s}) => {
  const f = useCurrentFrame();
  const shown = (s.lines || []).filter((l) => f >= fr(atOf(s, l, 0)));
  const tot = s.total && f >= fr(atOf(s, s.total, 99));
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {s.top && <div style={{position: 'absolute', top: 210, left: 60, right: 60, textAlign: 'center', fontFamily: HEAVY, fontSize: 70, color: K.red, textTransform: 'uppercase', lineHeight: 1.05}}><Rich text={s.top} /></div>}
      <div style={{position: 'absolute', top: s.top ? 380 : 260, width: 840, minHeight: 640, background: '#FFFFFF', boxShadow: '0 14px 40px rgba(80,40,50,0.16)', padding: '44px 56px 60px', transform: `translateY(${(1 - sp(f, 0)) * 60}px)`,
        WebkitMaskImage: 'linear-gradient(#000 0 0)', clipPath: 'polygon(0 0,100% 0,100% calc(100% - 14px),97% 100%,94% calc(100% - 14px),91% 100%,88% calc(100% - 14px),85% 100%,82% calc(100% - 14px),79% 100%,76% calc(100% - 14px),73% 100%,70% calc(100% - 14px),67% 100%,64% calc(100% - 14px),61% 100%,58% calc(100% - 14px),55% 100%,52% calc(100% - 14px),49% 100%,46% calc(100% - 14px),43% 100%,40% calc(100% - 14px),37% 100%,34% calc(100% - 14px),31% 100%,28% calc(100% - 14px),25% 100%,22% calc(100% - 14px),19% 100%,16% calc(100% - 14px),13% 100%,10% calc(100% - 14px),7% 100%,4% calc(100% - 14px),0 100%)'}}>
        <div style={{fontFamily: MONO, fontSize: 30, letterSpacing: 6, color: '#6B7686', textAlign: 'center'}}>{s.kicker || 'CUSTO REAL · EXEMPLO'}</div>
        <div style={{fontFamily: INTER, fontWeight: 900, fontSize: 50, color: K.ink, textAlign: 'center', marginTop: 6}}>{s.title}</div>
        <div style={{borderTop: '4px dashed #C9CED6', margin: '22px 0 18px'}} />
        {shown.map((l, i) => (
          <Slide key={i} at={atOf(s, l, 0)} dy={14}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: l.tone ? 700 : 400, fontSize: 42, color: l.tone ? tone(l.tone) : K.ink, padding: '8px 0'}}>
              <span>{l.l}</span><span>{l.v}</span>
            </div>
            {l.note && <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 26, color: tone(l.tone), marginTop: -6}}>{l.note}</div>}
          </Slide>
        ))}
        {tot && (
          <Pop at={atOf(s, s.total, 99)} from={0.85}>
            <div style={{borderTop: '4px dashed #C9CED6', marginTop: 18, paddingTop: 18, display: 'flex', justifyContent: 'space-between', fontFamily: HEAVY, fontSize: 58, color: tone(s.total.tone)}}>
              <span>{s.total.l}</span><span>{s.total.v}</span>
            </div>
          </Pop>
        )}
      </div>
    </AbsoluteFill>
  );
};

// conversa de WhatsApp
const Chat = ({s}) => {
  const f = useCurrentFrame();
  const msgs = (s.msgs || []).filter((m) => f >= fr(atOf(s, m, 0)));
  const typing = s.typing && f >= fr(atOf(s, s.typing, 0)) ? s.typing : null;
  let typed = '';
  if (typing) {
    const n = Math.floor((f - fr(atOf(s, typing, 0))) / 2);
    typed = typing.text.slice(0, n);
  }
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, left: 0, right: 0, height: 130, background: K.wa, display: 'flex', alignItems: 'center', padding: '0 36px', gap: 22}}>
        <div style={{width: 80, height: 80, borderRadius: 40, background: '#F6C9D4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>{s.avatar || '🎂'}</div>
        <div><div style={{fontFamily: INTER, fontWeight: 800, fontSize: 42, color: '#fff'}}>{s.name || 'Cliente nova'}</div>
          <div style={{fontFamily: INTER, fontWeight: 500, fontSize: 28, color: '#CFE7E2'}}>{s.status || (msgs.length ? 'online' : 'digitando...')}</div></div>
      </div>
      <div style={{position: 'absolute', top: 380, left: 36, right: 36, display: 'flex', flexDirection: 'column', gap: 22}}>
        {msgs.map((m, i) => (
          <Pop key={i} at={atOf(s, m, 0)} from={0.8} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 780, transformOrigin: m.me ? 'right' : 'left'}}>
            <div style={{background: m.me ? K.waMe : '#fff', borderRadius: 26, padding: '22px 30px 14px', boxShadow: '0 4px 14px rgba(0,0,0,0.10)', fontFamily: INTER, fontWeight: 500, fontSize: 50, color: '#111', lineHeight: 1.2}}>
              <Rich text={m.text} accent={K.green} />
              <div style={{fontSize: 24, color: '#7A8A86', textAlign: 'right', marginTop: 4}}>{m.time || '14:32'}{m.me ? ' ✓✓' : ''}</div>
            </div>
          </Pop>
        ))}
      </div>
      {s.input !== false && (
        <div style={{position: 'absolute', top: s.inputTop ?? 960, left: 36, right: 36, background: '#fff', borderRadius: 50, padding: '22px 36px', fontFamily: INTER, fontWeight: 500, fontSize: 44, color: typed ? '#111' : '#9AA4A2', boxShadow: '0 4px 14px rgba(0,0,0,0.08)'}}>
          {typed || 'Mensagem'}{typed && f % 20 < 10 ? '|' : ''}
        </div>
      )}
    </AbsoluteFill>
  );
};

// tela do app GPS do Preço
const App = ({s}) => {
  const f = useCurrentFrame();
  const secs = Math.min(s.timer ?? 0, Math.floor(f / FPS));
  const cols = [K.y, K.red, K.green, K.pink];
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      {s.top && <div style={{position: 'absolute', top: 230, left: 60, right: 60, textAlign: 'center', fontFamily: HEAVY, fontSize: 64, color: K.ink, textTransform: 'uppercase', lineHeight: 1.06}}><Rich text={s.top} /></div>}
      <div style={{position: 'absolute', top: s.top ? 420 : 250, width: 900, background: '#F4F6FA', borderRadius: 34, overflow: 'hidden', boxShadow: '0 16px 44px rgba(20,33,61,0.20)', transform: `translateY(${(1 - sp(f, 0)) * 80}px)`}}>
        <div style={{background: K.navy, color: '#fff', padding: '22px 34px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontFamily: INTER, fontWeight: 900, fontSize: 38}}>GPS do Preço{s.sub ? <span style={{color: K.y}}> · {s.sub}</span> : null}</div>
          {s.timer !== undefined && <div style={{background: K.y, color: K.ink, fontFamily: INTER, fontWeight: 900, fontSize: 30, padding: '6px 18px', borderRadius: 30}}>⏱ {secs} s</div>}
        </div>
        <div style={{padding: '26px 30px 34px'}}>
          {s.kicker && <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 24, color: '#6B7686', letterSpacing: 2, textAlign: 'right', marginBottom: 10}}>{s.kicker}</div>}
          {(s.cards || []).map((c, i) => (
            <Slide key={i} at={atOf(s, c, 0.3 + i * 0.5)} dy={30}>
              <div style={{background: '#fff', borderRadius: 18, borderTop: `8px solid ${c.color ? tone(c.color) : cols[i % 4]}`, padding: '18px 28px', marginBottom: 20, boxShadow: '0 4px 14px rgba(0,0,0,0.06)'}}>
                <div style={{fontFamily: INTER, fontWeight: 700, fontSize: 32, color: '#4A5060'}}>{c.label}</div>
                <div style={{fontFamily: HEAVY, fontSize: 84, color: c.tone ? tone(c.tone) : K.ink, lineHeight: 1.05}}>{c.value}</div>
                {c.sub && <div style={{fontFamily: INTER, fontWeight: 600, fontSize: 26, color: '#6B7686'}}>{c.sub}</div>}
              </div>
            </Slide>
          ))}
          {s.warn && <Pop at={atOf(s, s.warn, 2)}><div style={{background: '#F3A3A6', color: '#fff', fontFamily: INTER, fontWeight: 900, fontSize: 30, padding: '14px 24px', borderRadius: 14, textAlign: 'center'}}>{s.warn.text}</div></Pop>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// cartão final: pergunta + curte/compartilha/segue (+ oferta opcional)
const ICON = {
  like: <path d="M50 88 L14 52 C2 40 4 18 22 12 C35 8 45 15 50 25 C55 15 65 8 78 12 C96 18 98 40 86 52 Z" fill="#F0507A" />,
  share: <g fill="none" stroke={K.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M20 58 V82 H80 V58" /><path d="M50 64 V14" /><path d="M30 34 L50 14 L70 34" /></g>,
  follow: <g><circle cx="50" cy="50" r="42" fill={K.pink} /><path d="M50 28 V72 M28 50 H72" stroke="#fff" strokeWidth="11" strokeLinecap="round" /></g>,
};
const End = ({s, label}) => {
  const f = useCurrentFrame();
  const items = [['like', 'Curte'], ['share', 'Compartilha'], ['follow', s.follow || 'Segue']];
  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 250, width: 900, background: '#fff', borderRadius: 36, boxShadow: '0 16px 44px rgba(80,30,40,0.18)', padding: '40px 40px 46px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${0.85 + 0.15 * sp(f, 0)})`}}>
        <Logo label={label} scale={0.9} />
        {s.offer ? <>
          <div style={{fontFamily: INTER, fontWeight: 900, fontSize: 60, color: K.ink, marginTop: 26}}>{s.offer.price}</div>
          {s.offer.sub && <div style={{fontFamily: INTER, fontWeight: 800, fontSize: 36, color: K.green}}>{s.offer.sub}</div>}
          <div style={{marginTop: 24, background: K.green, color: '#fff', fontFamily: INTER, fontWeight: 900, fontSize: 52, padding: '22px 70px', borderRadius: 60, boxShadow: '0 8px 0 #157544', transform: `scale(${1 + Math.sin(f / 6) * 0.03})`}}>{s.offer.button || 'Comprar agora'}</div>
        </> : <div style={{fontFamily: INTER, fontWeight: 900, fontSize: 58, color: K.ink, marginTop: 30, textAlign: 'center', lineHeight: 1.15}}><Rich text={s.question || ''} /></div>}
        <div style={{display: 'flex', gap: 10, marginTop: 40}}>
          {items.map(([k, lab], i) => (
            <Pop key={k} at={0.5 + i * 0.25}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 260, transform: `scale(${1 + Math.max(0, Math.sin((f - 15 - i * 8) / 6)) * 0.07})`}}>
                <svg width="110" height="110" viewBox="0 0 100 100">{ICON[k]}</svg>
                <div style={{fontFamily: INTER, fontWeight: 900, color: K.ink, fontSize: 40, marginTop: 8, whiteSpace: 'nowrap'}}>{lab}</div>
              </div>
            </Pop>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', top: 1180, left: 60, right: 60, textAlign: 'center', fontFamily: HEAVY, fontSize: 60, color: K.ink, textTransform: 'uppercase', lineHeight: 1.1}}><Rich text={s.bottom || 'Segue pra *não perder* a próxima conta'} /></div>
      <div style={{position: 'absolute', top: 1380 + Math.abs(Math.sin(f / 7)) * 30, fontSize: 130, color: K.pink, fontFamily: INTER, fontWeight: 900}}>↓</div>
    </AbsoluteFill>
  );
};

const MAP = {headline: Headline, char: CharScene, receipt: Receipt, chat: Chat, app: App, end: End};

export const ClaroVideo = ({scenes, music, nicho = 'CONFEITARIA', bg = 'rosa', aviso}) => {
  const total = scenes.reduce((a, s) => a + Math.round(s.dur * FPS), 0);
  const hasVoice = scenes.some((x) => x.voice);
  let start = 0;
  return (
    <AbsoluteFill>
      {scenes.map((s, i) => {
        const d = Math.round(s.dur * FPS);
        const Comp = MAP[s.type];
        const el = (
          <Sequence key={i} from={start} durationInFrames={d}>
            <Background bg={s.bg || bg} />
            <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', fontFamily: INTER, fontWeight: 700, fontSize: 28, color: K.mute}}>{s.aviso ?? aviso ?? 'Valores de exemplo'}</div>
            <Comp s={s} label={nicho} />
            {(s.stickers || []).map((st, k) => <Sticker key={k} st={st} s={s} />)}
            {s.voice && <Audio src={staticFile(s.voice)} />}
            {s.type !== 'end' && s.words && <Karaoke words={s.words} hl={s.hl} />}
            {s.type !== 'end' && <div style={{position: 'absolute', top: 1400, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}><Logo label={nicho} /></div>}
          </Sequence>
        );
        start += d;
        return el;
      })}
      {music && <Audio src={staticFile(music)} volume={(f) => interpolate(f, [0, 10, total - 30, total], [0, hasVoice ? 0.1 : 0.45, hasVoice ? 0.1 : 0.45, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />}
    </AbsoluteFill>
  );
};
