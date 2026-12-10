// Sin Cards v2 : cartes uniques et animées (thème généré, motif personnalisé, titre, tampon, dos de carte)
import { SINS } from '../data/sins.js';
import { CARD_FLAVOR, FOLD, hashStr } from '../data/shinynames.js';

function sigil(ctx,sym,c){
ctx.save();ctx.lineWidth=8;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=c;ctx.fillStyle=c+'33';ctx.shadowColor=c;ctx.shadowBlur=30;
const P=()=>{ctx.fill();ctx.stroke();};
if(sym==='crown'){ctx.beginPath();ctx.moveTo(-90,40);ctx.lineTo(-90,-40);ctx.lineTo(-45,10);ctx.lineTo(0,-62);ctx.lineTo(45,10);ctx.lineTo(90,-40);ctx.lineTo(90,40);ctx.closePath();P();R(ctx,-95,46,190,26,6);P();[[-90,-40],[0,-62],[90,-40]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y-14,11,0,7);P();});}
else if(sym==='coins'){[60,36,12].forEach(y=>{ctx.beginPath();ctx.ellipse(-20,y,70,20,0,0,7);P();});ctx.beginPath();ctx.arc(45,-45,48,0,7);P();ctx.beginPath();ctx.arc(45,-45,30,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(45,-65);ctx.lineTo(45,-25);ctx.stroke();}
else if(sym==='rose'){for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.beginPath();ctx.arc(Math.cos(a)*30,-30+Math.sin(a)*30,34,0,7);P();}ctx.beginPath();ctx.arc(0,-30,14,0,4.5);ctx.stroke();ctx.beginPath();ctx.moveTo(0,10);ctx.bezierCurveTo(-20,50,20,70,0,100);ctx.stroke();ctx.beginPath();ctx.moveTo(4,62);ctx.quadraticCurveTo(50,40,60,70);ctx.quadraticCurveTo(30,80,4,62);P();}
else if(sym==='eye'){ctx.beginPath();ctx.moveTo(-105,0);ctx.quadraticCurveTo(0,-85,105,0);ctx.quadraticCurveTo(0,85,-105,0);P();ctx.beginPath();ctx.arc(0,0,38,0,7);P();ctx.fillStyle='#050505';ctx.beginPath();ctx.ellipse(0,0,9,30,0,0,7);ctx.fill();for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*30,-44+Math.abs(i)*6);ctx.lineTo(i*38,-68+Math.abs(i)*8);ctx.stroke();}}
else if(sym==='maw'){ctx.beginPath();ctx.moveTo(-100,-8);ctx.quadraticCurveTo(0,-120,100,-8);ctx.closePath();P();ctx.beginPath();ctx.moveTo(-100,8);ctx.quadraticCurveTo(0,120,100,8);ctx.closePath();P();ctx.fillStyle=c;for(let x=-72;x<=72;x+=29){ctx.beginPath();ctx.moveTo(x-11,-8);ctx.lineTo(x+11,-8);ctx.lineTo(x,26);ctx.closePath();ctx.fill();}for(let x=-58;x<=58;x+=29){ctx.beginPath();ctx.moveTo(x-11,8);ctx.lineTo(x+11,8);ctx.lineTo(x,-24);ctx.closePath();ctx.fill();}}
else if(sym==='flame'){const f=(s,oy)=>{ctx.beginPath();ctx.moveTo(0,-100*s+oy);ctx.bezierCurveTo(60*s,-30*s+oy,85*s,20*s+oy,52*s,72*s+oy);ctx.quadraticCurveTo(0,112*s+oy,-52*s,72*s+oy);ctx.bezierCurveTo(-85*s,20*s+oy,-35*s,-20*s+oy,0,-100*s+oy);P();};f(1,0);f(.5,38);}
else{ctx.beginPath();ctx.arc(0,-25,70,Math.PI*.28,Math.PI*1.72,false);ctx.arc(32,-38,58,Math.PI*1.6,Math.PI*.4,true);ctx.closePath();P();[-62,0,62].forEach((x,i)=>{ctx.beginPath();ctx.ellipse(x,80,32,i%2?10:16,0,0,7);ctx.stroke();});ctx.font='700 30px Cinzel, serif';ctx.fillStyle=c;ctx.fillText('z',70,-60);ctx.font='700 22px Cinzel, serif';ctx.fillText('z',96,-86);}
ctx.restore();
}

export { sigil };

export const RAR = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic', 'Shiny', 'Prisme', 'Infinite'];
export const RARC = { Common: '#9a948c', Uncommon: '#6fcf7f', Rare: '#5fa8ff', Epic: '#b77bff', Legendary: '#e8c46a', Mythic: '#ff5f6d', Shiny: '#7fffe0', Prisme: '#ffd6ff', Infinite: '#ffffff' };

// Palettes : [couleur A, couleur B, reflet nacré]
const PAL = {
  org: [[242, 190, 72], [128, 226, 255], [255, 246, 226]],   // or et glace
  ava: [[255, 150, 30], [255, 214, 90], [255, 244, 210]],    // braise et or
  lux: [[200, 90, 255], [255, 70, 160], [255, 222, 248]],    // améthyste et rose
  env: [[40, 225, 140], [150, 255, 60], [220, 255, 230]],    // émeraude et poison
  gou: [[255, 90, 40], [255, 175, 20], [255, 232, 190]],     // sang et miel
  col: [[255, 40, 50], [255, 120, 40], [255, 210, 190]],     // sang et cendre
  par: [[60, 120, 255], [0, 225, 225], [220, 240, 255]]      // abysse
};
const SHINYK = ['shiny', 'prism', 'infshiny', 'band', 'glitch', 'neg'];

// Normalise une entrée (formats anciens compris) et applique le jugement de la bande
function entry(raw, i, judged) {
  const s = SINS[i];
  let kind = raw.kind === 'inf' ? 'infshiny' : raw.kind || 'num';
  const scale = raw.scale || 100;
  let value = raw.value ?? raw.score ?? null;
  if (kind === 'num' && value > scale) kind = 'exc';
  const e = { sin: s, kind, value, scale, label: raw.label || '', band: raw.band || null, chip: null, sub: '' };
  if (e.band && e.band.name) { e.kind = 'band'; e.chip = String(e.band.name).toUpperCase(); e.sub = 'Shiny décerné par la bande'; }
  else if (kind === 'shiny' || kind === 'prism') { e.chip = (e.label || 'SHINY').toUpperCase(); e.sub = kind === 'prism' ? 'Shiny Prisme' : 'Rang Shiny'; }
  else if (kind === 'infshiny') { e.chip = '∞ ' + (e.label || 'SHINY').toUpperCase(); e.sub = 'Shiny Infini'; }
  else if (kind === 'glitch') { e.chip = 'NaN'; e.sub = 'Inquantifiable'; }
  else if (kind === 'neg') { e.chip = (e.label || '0').toUpperCase(); e.sub = 'Shiny négatif'; }
  else e.sub = e.label || '';
  if (judged) { /* carte jugée : la note est déjà la valeur affichée */ }
  else if (e.band && e.band.score != null && e.kind !== 'band') e.sub += (e.sub ? ' · ' : '') + 'Bande ' + e.band.score + '/10';
  else if (e.band && e.band.score != null && e.kind === 'band') e.sub += ' · ' + e.band.score + '/10';
  e.pct = e.value == null ? 0 : e.value / e.scale * 100;
  e.key = kind === 'infshiny' ? 1e6 : e.kind === 'prism' ? 3000 : (e.kind === 'shiny' || e.kind === 'band') ? 2000 + e.pct : e.kind === 'glitch' ? 50 : e.kind === 'neg' ? -1 : e.pct;
  return e;
}

export function compute(card) {
  const E = (card.sins || []).map((r, i) => entry(r, i, card.judged));
  const shiny = E.filter(e => SHINYK.includes(e.kind)).length;
  const trueShiny = E.filter(e => ['shiny', 'prism', 'infshiny', 'band'].includes(e.kind)).length;
  let dom = 0; E.forEach((e, i) => { if (e.key > E[dom].key) dom = i; });
  const over = E.filter(e => e.kind === 'exc').length;
  const pcts = E.filter(e => e.kind === 'num').map(e => e.pct);
  let rar = 'Common';
  // Au-dessus de 4 Shiny, la carte entière devient Infinie
  const infinite = E.some(e => e.kind === 'infshiny') || trueShiny >= 5;
  if (infinite) rar = 'Infinite';
  else if (E.some(e => e.kind === 'prism')) rar = 'Prisme';
  else if (shiny) rar = 'Shiny';
  else if (over >= 2) rar = 'Mythic';
  else if (over === 1) rar = 'Legendary';
  else if (pcts.filter(v => v >= 71).length >= 2) rar = 'Epic';
  else if (pcts.some(v => v >= 71)) rar = 'Rare';
  else if (pcts.some(v => v >= 41)) rar = 'Uncommon';
  const fl = CARD_FLAVOR[SINS[dom].k];
  let title = trueShiny >= 5 ? 'THE INFINITE SIN' : trueShiny >= 3 ? `THE ${FOLD[Math.min(trueShiny, 7)]} ANOMALY` : fl.title;
  if (!shiny && !over && E.every(e => e.pct <= 15)) title = 'THE SUSPICIOUS SAINT';
  const pill = shiny ? `SHINY ×${shiny}` + (rar === 'Prisme' ? ' · PRISME' : rar === 'Infinite' ? ' · ∞' : '') : rar.toUpperCase();
  // Lucidité : le test contre la bande
  let line = 'PÉCHÉ DOMINANT · ' + SINS[dom].n.toUpperCase();
  const pairs = E.filter(e => e.band && e.band.score != null && e.value != null && e.scale === 100);
  if (card.judged) line = 'JUGÉ PAR LA BANDE · DOMINANT : ' + SINS[dom].n.toUpperCase();
  else if (pairs.length) {
    const d = pairs.reduce((a, e) => a + (e.band.score - Math.min(e.value, 150) / 10), 0) / pairs.length;
    line = d >= 2 ? 'LUCIDITÉ : SE CROIT SAINT, LA BANDE DIT L’INVERSE' : d <= -2 ? 'LUCIDITÉ : S’ACCUSE PLUS QUE LA BANDE' : 'LUCIDITÉ : LA BANDE CONFIRME LE VERDICT';
  }
  const h = hashStr((card.name || '') + '|' + (card.date || '') + '|' + JSON.stringify(card.sins)).toString(36).toUpperCase().padStart(6, '0');
  const pal = trueShiny >= 4 ? 'nebula' : PAL[SINS[dom].k];
  return { E, shiny, trueShiny, dom, rar, ri: RAR.indexOf(rar), title, pill, line, stamp: fl.stamp, words: fl.words, pal, id: 'SS-' + String(card.name || 'X').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) + '-' + h.slice(-4) };
}

const R = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const hsl = (h, s, l, a = 1) => `hsla(${((h % 360) + 360) % 360},${s}%,${l}%,${a})`;
function colorFn(pal) {
  if (pal === 'nebula') return (p, l = 60, a = 1) => hsl(p * 40, 85, Math.max(20, Math.min(85, l)), a);
  const [A, B, P] = pal;
  return (p, l = 60, a = 1) => { const k = (Math.sin(p) + 1) / 2, w = Math.max(0, Math.sin(p * 2.3)) * .35, f = Math.min(1.15, Math.max(.3, (l - 30) / 40)); const c = A.map((v, i) => Math.round(Math.min(255, ((v * (1 - k) + B[i] * k) * (1 - w) + P[i] * w) * f))); return `rgba(${c.join(',')},${a})`; };
}
function grad(c, G, x0, x1, t, l = 62) { const g = c.createLinearGradient(x0, 0, x1, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, G(t * 1.2 + i * 1.05, l)); return g; }
const EMB = Array.from({ length: 44 }, (_, i) => ({ x: (i * 397) % 1000, s: .3 + ((i * 13) % 10) / 10, o: (i * 71) % 1400, r: 1 + (i % 3) }));
function fit(c, text, maxW, size, weight, fam) { do { c.font = `${weight} ${size}px ${fam}`; if (c.measureText(text).width <= maxW) break; size -= 1; } while (size > 12); return size; }

function background(c, G, t) {
  c.fillStyle = '#04050a'; c.fillRect(0, 0, 1000, 1400);
  for (let i = 0; i < 5; i++) {
    c.beginPath(); const y = 240 + i * 230; c.moveTo(0, y);
    for (let x = 0; x <= 1000; x += 50) c.lineTo(x, y + 60 * Math.sin(x / 170 + t * .6 + i) + 40 * Math.cos(x / 90 - t * .4));
    c.lineTo(1000, y + 260); c.lineTo(0, y + 260); c.closePath();
    const g = c.createLinearGradient(0, y - 80, 0, y + 260); g.addColorStop(0, G(t * .7 + i * 1.3, 50, 0)); g.addColorStop(.25, G(t * .7 + i * 1.3, 45, .22)); g.addColorStop(1, 'rgba(4,5,10,0)'); c.fillStyle = g; c.fill();
  }
  EMB.forEach(e => { const y = ((e.o + t * 30 * e.s) % 1500) - 50; c.fillStyle = G(t + e.x / 100, 80, .6); c.save(); c.translate(e.x + 15 * Math.sin(t + e.o), y); c.rotate(t * e.s); c.fillRect(-e.r, -e.r, e.r * 2, e.r * 2); c.restore(); });
  const v = c.createRadialGradient(500, 700, 300, 500, 700, 900); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.78)'); c.fillStyle = v; c.fillRect(0, 0, 1000, 1400);
}
function frame(c, G, t) {
  R(c, 0, 0, 1000, 1400, 44);
  const cg = c.createConicGradient(t * .45, 500, 700); for (let i = 0; i <= 10; i++) cg.addColorStop(i / 10, i % 2 ? G(t + i, 70) : '#0b0d14');
  c.fillStyle = cg; c.fill(); return cg;
}

export function draw(cv, card, t = 2, k = 1) {
  const c = cv.getContext('2d'); if (cv.width !== 1000 * k) { cv.width = 1000 * k; cv.height = 1400 * k; }
  const C = compute(card), G = colorFn(C.pal);
  c.save(); c.scale(k, k); c.clearRect(0, 0, 1000, 1400);
  const cg = frame(c, G, t);
  c.save(); R(c, 22, 22, 956, 1356, 30); c.clip();
  background(c, G, t);
  c.strokeStyle = G(t * 1.5, 60, .7); c.lineWidth = 2; R(c, 40, 40, 920, 1320, 22); c.stroke();
  // en-tête
  c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = 'rgba(230,234,240,.55)'; c.font = '700 24px Cinzel, serif'; c.fillText('SEVEN SINS · PLAYER CARD', 70, 106);
  c.font = '800 21px Inter, sans-serif'; const pw = c.measureText(C.pill).width + 34; R(c, 930 - pw, 77, pw, 42, 21);
  if (C.shiny || C.ri >= 4) { c.fillStyle = grad(c, G, 930 - pw, 930, t); c.fill(); c.fillStyle = '#04050a'; } else { c.lineWidth = 2; c.strokeStyle = RARC[C.rar]; c.stroke(); c.fillStyle = RARC[C.rar]; }
  c.textAlign = 'center'; c.fillText(C.pill, 930 - pw / 2, 105);
  // nom et titre
  const name = String(card.name || '').toUpperCase();
  fit(c, name, 860, 128, 900, 'Cinzel, serif'); c.shadowColor = G(t, 60); c.shadowBlur = 34; c.fillStyle = grad(c, G, 220, 780, t * 1.3, 72); c.fillText(name, 500, 236); c.shadowBlur = 0;
  c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.3)'; c.strokeText(name, 500, 236);
  fit(c, C.title, 860, 40, 700, 'Cinzel, serif'); c.fillStyle = grad(c, G, 260, 740, t + 3, 74); c.fillText(C.title, 500, 294);
  // motif central
  const cx = 500, cy = 508, RR = 170;
  c.beginPath(); c.arc(cx, cy, RR + 18, 0, 7); c.fillStyle = 'rgba(0,0,0,.6)'; c.fill(); c.lineWidth = 5; c.strokeStyle = cg; c.stroke();
  c.save(); c.translate(cx, cy); for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30 + t * .1; c.strokeStyle = G(t + i * .3, 55, .4); c.lineWidth = 2; c.beginPath(); c.moveTo(Math.cos(a) * (RR + 34), Math.sin(a) * (RR + 34)); c.lineTo(Math.cos(a) * (RR + (i % 3 ? 48 : 72)), Math.sin(a) * (RR + (i % 3 ? 48 : 72))); c.stroke(); } c.restore();
  if (C.shiny >= 2) {
    // constellation : les péchés shiny s'allument et se relient
    const pts = SINS.map((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7 + t * .05; return [cx + Math.cos(a) * RR * .78, cy + Math.sin(a) * RR * .78]; });
    const lit = C.E.map((e, i) => SHINYK.includes(e.kind) ? i : -1).filter(i => i >= 0);
    c.lineWidth = 2.5; lit.forEach((a, j) => { const b = lit[(j + 1) % lit.length]; c.strokeStyle = G(t * 1.3 + j * 1.6, 62, .75); c.beginPath(); c.moveTo(...pts[a]); c.lineTo(...pts[b]); c.stroke(); });
    SINS.forEach((s, i) => { c.save(); c.translate(...pts[i]); c.scale(.3, .3); const e = C.E[i]; sigil(c, s.sym, SHINYK.includes(e.kind) ? G(t * 1.4 + i, 64) : e.kind === 'exc' ? s.c : '#4a4550'); c.restore(); });
    const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][C.shiny];
    c.font = '900 64px Cinzel, serif'; c.fillStyle = grad(c, G, cx - 60, cx + 60, t + 1, 74); c.textAlign = 'center'; c.fillText(roman, cx, cy + 22);
  } else {
    // sceau du péché dominant, assiégé de répliques
    c.save(); c.translate(cx, cy + 6); c.scale(.9, .9); sigil(c, SINS[C.dom].sym, G(t * 1.4, 64)); c.restore();
    C.words.forEach((w, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / C.words.length + t * .22, rx = cx + Math.cos(a) * RR * .98, ry = cy + Math.sin(a) * RR * .98;
      c.font = '800 17px Inter, sans-serif'; const tw = c.measureText(w).width + 20; c.save(); c.translate(rx, ry);
      R(c, -tw / 2, -15, tw, 30, 12); c.fillStyle = 'rgba(5,8,16,.85)'; c.fill(); c.lineWidth = 2; c.strokeStyle = G(t * 1.2 + i, 62); c.stroke();
      c.beginPath(); c.moveTo(-6, 15); c.lineTo(0, 25); c.lineTo(6, 15); c.fillStyle = G(t * 1.2 + i, 62); c.fill();
      c.fillStyle = '#eef3f8'; c.textAlign = 'center'; c.fillText(w, 0, 6); c.restore(); });
  }
  // tampon
  c.save(); c.translate(808, cy + 172); c.rotate(-.2); fit(c, C.stamp, 230, 30, 900, 'Cinzel, serif'); const stw = c.measureText(C.stamp).width + 28;
  R(c, -stw / 2, -26, stw, 46, 6); c.lineWidth = 4; c.strokeStyle = 'rgba(255,70,80,.9)'; c.stroke(); c.fillStyle = 'rgba(255,70,80,.95)'; c.textAlign = 'center'; c.fillText(C.stamp, 0, 8); c.restore();
  c.fillStyle = 'rgba(230,234,240,.62)'; c.textAlign = 'center'; fit(c, C.line, 860, 20, 600, 'Inter, sans-serif'); c.fillText(C.line, 500, 764);
  // lignes de scores
  const y0 = 792, rh = 70;
  C.E.forEach((e, i) => { const s = e.sin, y = y0 + i * rh;
    c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1; c.beginPath(); c.moveTo(70, y); c.lineTo(930, y); c.stroke();
    c.fillStyle = e.chip ? G(t * 1.3 + i, 62) : s.c; c.beginPath(); c.arc(86, y + 30, 9, 0, 7); c.fill();
    c.textAlign = 'left'; c.fillStyle = '#eef2f6'; c.font = (e.chip || i === C.dom ? '800' : '600') + ' 29px Inter, sans-serif'; c.fillText(s.n, 110, y + 40);
    c.fillStyle = 'rgba(230,234,240,.55)'; fit(c, e.sub, 400, 19, 500, 'Inter, sans-serif'); c.fillText(e.sub, 110, y + 62);
    c.textAlign = 'right';
    if (e.chip) {
      const fs = fit(c, e.chip, 300, 25, 900, 'Inter, sans-serif'); const tw = c.measureText(e.chip).width, w = tw + 36, x = 930 - w;
      c.save(); c.shadowColor = G(t * 1.3 + i, 60); c.shadowBlur = 20; R(c, x, y + 14, w, 44, 22);
      if (e.kind === 'glitch') { c.fillStyle = '#0a0f12'; c.fill(); c.restore(); c.strokeStyle = '#00f0ff'; c.lineWidth = 2; R(c, x, y + 14, w, 44, 22); c.stroke(); c.textAlign = 'center'; c.fillStyle = '#ff2bd6'; c.fillText(e.chip, x + w / 2 - 2, y + 45); c.fillStyle = '#00f0ff'; c.fillText(e.chip, x + w / 2 + 2, y + 45); c.fillStyle = '#fff'; c.fillText(e.chip, x + w / 2, y + 45); return; }
      if (e.kind === 'neg') { c.fillStyle = '#e8eaee'; c.fill(); c.restore(); c.fillStyle = '#04050a'; }
      else { c.fillStyle = grad(c, G, x - 60, x + w + 60, t + i * .9, 64); c.fill(); c.restore(); c.lineWidth = 1.5; c.strokeStyle = 'rgba(255,255,255,.5)'; R(c, x, y + 14, w, 44, 22); c.stroke(); c.fillStyle = '#04050a'; }
      if (e.kind === 'prism') { c.lineWidth = 3; c.strokeStyle = grad(c, colorFn('nebula'), x, x + w, t * 2, 70); R(c, x - 4, y + 10, w + 8, 52, 26); c.stroke(); c.fillStyle = '#04050a'; }
      c.textAlign = 'center'; c.font = `900 ${fs}px Inter, sans-serif`; c.fillText(e.chip, x + w / 2, y + 45);
    } else {
      const unit = '/' + e.scale; c.font = '600 19px Inter, sans-serif'; const sw = c.measureText(unit).width; c.fillStyle = 'rgba(230,234,240,.55)'; c.fillText(unit, 930, y + 46);
      c.font = '700 44px Cinzel, serif'; if (e.kind === 'exc') { c.shadowColor = s.c; c.shadowBlur = 22; c.fillStyle = s.c; } else c.fillStyle = '#eef2f6';
      c.fillText(String(e.value ?? '—'), 926 - sw, y + 48); c.shadowBlur = 0;
    }
  });
  c.strokeStyle = 'rgba(255,255,255,.15)'; c.beginPath(); c.moveTo(70, 1290); c.lineTo(930, 1290); c.stroke();
  const dt = (card.date || '').split('-').reverse().join('/');
  c.fillStyle = 'rgba(230,234,240,.5)'; c.font = '600 20px Inter, sans-serif'; c.textAlign = 'left'; c.fillText('TEST DU ' + dt, 70, 1330);
  c.textAlign = 'right'; c.fillText(C.id, 930, 1330); c.textAlign = 'center'; c.font = 'italic 500 17px Inter, sans-serif'; c.fillText('Tout le monde a un péché.', 500, 1330);
  c.restore(); c.restore();
  return C;
}

// Dos de carte : le sceau VII
export function drawBack(cv, card, t = 0, k = 1) {
  const c = cv.getContext('2d'); if (cv.width !== 1000 * k) { cv.width = 1000 * k; cv.height = 1400 * k; }
  const C = compute(card), G = colorFn(C.pal);
  c.save(); c.scale(k, k); frame(c, G, t); c.save(); R(c, 22, 22, 956, 1356, 30); c.clip(); background(c, G, t);
  c.translate(500, 640);
  for (let r = 0; r < 3; r++) { c.beginPath(); c.arc(0, 0, 300 - r * 70, 0, 7); c.lineWidth = r === 1 ? 2 : 4; c.setLineDash(r === 1 ? [10, 12] : []); c.strokeStyle = G(t + r, 60, .8); c.stroke(); }
  c.setLineDash([]);
  SINS.forEach((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7 + t * .1; c.save(); c.translate(Math.cos(a) * 300, Math.sin(a) * 300); c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fillStyle = s.c; c.shadowColor = s.c; c.shadowBlur = 24; c.fill(); c.restore(); });
  c.font = '900 170px Cinzel, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff2a3a'; c.shadowBlur = 40; c.fillStyle = '#c4202c'; c.fillText('VII', 0, 10); c.shadowBlur = 0;
  c.font = '900 80px Cinzel, serif'; c.fillStyle = grad(c, G, -300, 300, t, 72); c.fillText('SEVEN SINS', 0, 470);
  c.font = 'italic 500 26px Inter, sans-serif'; c.fillStyle = 'rgba(230,234,240,.6)'; c.fillText('Retourne-la si tu oses.', 0, 540);
  c.restore(); c.restore();
}
