// Football Mythos · #78 "Haaland: 5 Weird Things You Didn't Know" — PRINCIPAL (fatos estranhos de megastar, ~37 s, loop)
// Regras de abertura do brief 14/12: quadro 0 = rosto grande do Haaland de frente (>½ da altura), em movimento; algo muda a cada 0,5 s;
// traços exagerados (coque loiro alto, olhos claros); sem plano vazio; troca de cena quando a frase muda.
// Fatos (roteirista, conferidos): nasceu em Leeds em 21/07/2000 e joga pela Noruega; 9 gols contra Honduras no Mundial Sub-20 (30/05/2019);
// coração e fígado de vaca, óculos contra luz azul antes de dormir e fita na boca para dormir: relato dele (podcast Impaulsive, 2023).
// A narração não recomenda a fita. Sem escudo: Noruega só pela cor + 9; clube só azul-celeste + 9. v1 (15/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Haaland was born in England. Not Norway.", "Number one. Erling Haaland was born in Leeds, in 2000. He plays for Norway.",
  "Number two. Under-20 World Cup, 2019. Against Honduras, he scored nine goals. In one game.", "Number three. His diet includes cow's heart... and liver.",
  "Number four. Hours before bed, he puts on glasses that block blue light.", "Number five. Then he tapes his mouth shut. He says it makes him breathe through his nose.",
  "Weirdest habit: the heart and liver... or the mouth tape?"];
export const PLAN = [[0.08, 3.32], [3.77, 9.17], [9.82, 17.16], [17.86, 21.72], [22.42, 26.94], [28.04, 32.8], [33.6, 36.52]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).haaland, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).haaland; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 15/12)
const T_NOR = 8.78, T_NINE = 14.71, T_HEART = 20.36, T_LIVER = 21.37, T_GLASS = 25.17, T_BLUE = 26.31, T_TAPE = 29.51, T_NOSE = 32.23;
export const FRZ = 18;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_TAPE) + 6, silence: [q(SEG[4][1]) + 2, q(SEG[5][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(T_TAPE) + 6, q(T_TAPE) + 6 + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p78_haaland");
const lerp = (a, b, u) => a + (b - a) * u;
// corte de câmera dentro do plano (reenquadra no meio, para nenhum plano passar de ~3 s parado no mesmo enquadramento)
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(7800 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 12, 12, 5, 10, 13, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 76, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;
// selo do item (1/5 … 5/5) + rótulo
const badge = (n, lab, l, y = 690) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.15 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="-330" y="-64" width="660" height="112" rx="20" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/>` +
    `<text x="-300" y="24" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="76" fill="#b8f135">${n}/5</text><text x="-180" y="20" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="60" fill="#f4f4f0">${lab}</text></g>`; };

// ---------- o rosto de perto (olhos claros) + pontos de referência ----------
// medido: com escala S e topo hy, centro dos olhos em (cx ± 82k, hy + 80k), boca em (cx, hy + 210k), k = S/3.6
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  const g = whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }).replaceAll('fill="#5a3320"', 'fill="#4f8ac4"');
  return { svg: g, eyeL: [cx - 82 * k, hy + 80 * k], eyeR: [cx + 82 * k, hy + 80 * k], mouth: [cx, hy + 210 * k], k }; }
// fita branca na boca
const tape = (x, y, k, rot = -4, op = 1) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(k)})" opacity="${f2(op)}"><rect x="-120" y="-38" width="240" height="76" rx="8" fill="#f4f2ea" stroke="#c8c4b6" stroke-width="5"/><path d="M-120,-38 l12,8 l-12,8 l12,8 l-12,8 l12,8 l-12,8 l12,8 l-12,8 l12,8" stroke="#c8c4b6" stroke-width="4" fill="none"/><path d="M120,-38 l-12,8 l12,8 l-12,8 l12,8 l-12,8 l12,8 l-12,8 l12,8 l-12,8" stroke="#c8c4b6" stroke-width="4" fill="none"/></g>`;
// mão (palma + 4 dedos + polegar), pele clara
const hand = (x, y, k, rot = 0) => { let g = `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(k)})">`;
  g += `<rect x="-70" y="40" width="140" height="260" rx="50" fill="#6cb4e4" stroke="#1a4a70" stroke-width="6"/>`;   // manga azul
  g += `<path d="M-80,40 Q-90,-40 -70,-70 L70,-70 Q90,-40 80,40 Z" fill="#f0c4a0" stroke="#6b3e2a" stroke-width="6"/>`;
  for (let i = 0; i < 4; i++) g += `<rect x="${-68 + i * 36}" y="-170" width="32" height="${110 - Math.abs(i - 1.5) * 14}" rx="16" fill="#f0c4a0" stroke="#6b3e2a" stroke-width="5"/>`;
  g += `<rect x="70" y="-60" width="34" height="90" rx="17" fill="#f0c4a0" stroke="#6b3e2a" stroke-width="5" transform="rotate(-30 87 -15)"/>`;
  return g + `</g>`; };
const night = (id = "nb", c1 = "#1d3f94", c2 = "#040a2a") => `<radialGradient id="${id}" cx="0.5" cy="0.4" r="0.75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;

// ---------- 0 · gancho = capa: a mão pressiona a fita (0 s) → olhos abrem (0,5 s) → push-in (1 s) → arranca a fita (1,5 s) ----------
function shHook(l, len, o = {}) { const push = o.end ? 1.08 - 0.08 * clamp(l / len) : 1 + 0.03 * clamp(l / 24) + 0.05 * BZ.io(clamp((l - 24) / 14)) + 0.01 * clamp((l - 40) / 40);
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 10 * Math.sin(l * 0.13), x1: 10 * Math.sin(l * 0.13), y0: 8 * Math.sin(l * 0.17 + 1), y1: 8 * Math.sin(l * 0.17 + 1) }], 540, 1150);
  let s = night() + dust(l, 1920, 20);
  const eyesOpen = o.end ? l < len - 10 : l >= 12, rip = o.end ? 0 : BZ.out(clamp((l - 36) / 8));
  const F = face(C.haa, { mouth: rip > 0.5 ? "grin" : "press", eyes: eyesOpen ? undefined : "closed", brow: rip > 0.5 ? 0.7 : 0.1 }, l, { s: 4.6, hy: 860 + 10 * Math.sin(l * 0.21), rot: (!o.end && l > 44 ? 4 * Math.sin((l - 44) * 0.25) : 0) });
  s += F.svg;
  if (rip < 1) { const tx = F.mouth[0] + 520 * rip, ty = F.mouth[1] - 260 * rip; const pr = rip > 0 ? 0 : 10 * Math.sin(l * 0.5); s += tape(tx, ty + pr * 0.3, F.k * 1.05, -4 - 40 * rip, 1 - 0.3 * rip) + hand(tx + 40 * F.k, ty + 150 * F.k + pr, F.k * 1.0, -6 - 30 * rip); }
  else if (l < 60) s += tape(F.mouth[0] + 520 + (l - 44) * 18, F.mouth[1] - 260 - (l - 44) * 10, F.k, -44 - (l - 44) * 6, Math.max(0, 0.7 - (l - 44) * 0.05));
  return c.open + s + c.close + flashRect(!o.end && l >= 36 && l < 42 ? 0.14 * (1 - (l - 36) / 6) : 0) + SHADE(700, 0.45); }

// ---------- 1 · 1/5: bebê de gorro e chupeta numa rua de tijolos inglesa, chuva → corte para a camisa vermelha da Noruega com o 9 ----------
function bricks(y0, y1, l) { let s = `<rect y="${y0}" width="1080" height="${y1 - y0}" fill="#8a3a28"/>`; for (let r = 0; ; r++) { const y = y0 + r * 60; if (y > y1) break; s += `<rect y="${y}" width="1080" height="6" fill="#c8b8a0" opacity="0.55"/>`;
  for (let c = 0; c < 10; c++) s += `<rect x="${(c * 130 + (r % 2) * 65) % 1170 - 60}" y="${y}" width="6" height="60" fill="#c8b8a0" opacity="0.55"/>`; } return s; }
const rain = (l, n = 40) => Array.from({ length: n }, (_, i) => { const R = rng(7900 + i), x = (R() * 1180 + l * 4) % 1180 - 50, y = (R() * 1920 + l * 46) % 2000 - 80; return `<path d="M${f2(x)},${f2(y)} l-10,46" stroke="#cfe0ff" stroke-width="4" stroke-opacity="0.35"/>`; }).join("");
function babyHead(l) { const F = face(C.baby, { mouth: "o", brow: 0.3 }, l, { s: 2.4, hy: 1080 + 8 * Math.sin(l * 0.2), rot: 4 * Math.sin(l * 0.13) }), k = F.k;
  const hx = 540, top = 1080 - 200 * k;
  let g = F.svg + `<path d="M${f2(hx - 215 * k)},${f2(top + 150 * k)} Q${hx},${f2(top - 170 * k)} ${f2(hx + 215 * k)},${f2(top + 150 * k)} Z" fill="#c8102e"/><rect x="${f2(hx - 225 * k)}" y="${f2(top + 120 * k)}" width="${f2(450 * k)}" height="${f2(70 * k)}" rx="${f2(30 * k)}" fill="#f4f4f0"/><circle cx="${hx}" cy="${f2(top - 70 * k)}" r="${f2(46 * k)}" fill="#f4f4f0"/>`;
  g += `<g transform="translate(${f2(F.mouth[0])} ${f2(F.mouth[1] + 6 * k)})"><ellipse rx="${f2(70 * k)}" ry="${f2(40 * k)}" fill="#7ac0f0" stroke="#2a6a9a" stroke-width="5"/><circle cy="${f2(34 * k)}" r="${f2(26 * k)}" fill="none" stroke="#2a6a9a" stroke-width="${f2(9 * k)}"/></g>`;
  return g; }
function shLeeds(l, len, kN) { const c = cam2(l, len, 46, { s0: 1.0, s1: 1.06, x0: -30, x1: 0 }, { s0: 1.28, s1: 1.36, x0: 10, x1: -20, y0: -60, y1: -60 }, 540, 1150);
  let s = "";
  if (l < kN - 6) { s += `<rect width="1080" height="1920" fill="#3a4660"/>` + bricks(300, 1500, l) + `<rect y="1500" width="1080" height="420" fill="#2a2e38"/><rect y="1490" width="1080" height="16" fill="#5a5e68"/>` + rain(l) + babyHead(l);
    s += l >= 10 ? `<g opacity="${f2(clamp((l - 10) / 6))}"><rect x="270" y="1580" width="540" height="110" rx="14" fill="#0b0d14" fill-opacity="0.85"/><text x="540" y="1660" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="76" text-anchor="middle" fill="#f4f4f0">LEEDS · 2000</text></g>` : ""; }
  else { const u = clamp((l - kN + 6) / 10); s += night("nbN", "#9a1a2e", "#2a0610");
    s += whoV("front", { armL: [150, 10], armR: [150, 10], handL: "fist", handR: "fist", headRot: 3 * Math.sin(l * 0.1), face: { mouth: "grin", brow: 0.8 } }, C.haaN, 540, 2980 + 60 * (1 - BZ.out(u)) - 40 * Math.abs(Math.sin(l * 0.3)), 2.0).replaceAll('fill="#5a3320"', 'fill="#4f8ac4"');
    s += `<g opacity="${f2(u)}"><rect x="290" y="1580" width="500" height="110" rx="14" fill="#0b0d14" fill-opacity="0.85"/><text x="540" y="1660" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="76" text-anchor="middle" fill="#f4f4f0">NORWAY</text></g>`; }
  return c.open + s + c.close + SHADE(760, 0.45) + (l >= 8 ? badge(1, "BORN IN LEEDS", l - 8) : ""); }

// ---------- 2 · 2/5: o contador de gols dele sobe 1…9 (batidas acelerando); Haaland comemora de vermelho ----------
function goalTimes(kStart, kNine) { const t = []; for (let i = 0; i < 9; i++) { const u = (i + 1) / 9; t.push(Math.round(kStart + (kNine - kStart) * (1 - Math.pow(1 - u, 1.6)))); } return t; }
function shNine(l, len, kNine) { const c = cam2(l, len, 72, { s0: 1.0, s1: 1.06 }, { s0: 1.22, s1: 1.32, y0: 40, y1: 40 }, 540, 1100);
  const T = goalTimes(18, kNine), n = T.filter((t) => l >= t).length, last = n ? T[n - 1] : -99, pop = l - last < 6 ? 1 - (l - last) / 6 : 0;
  let s = stadium(l, { cols: ["#c8102e", "#f4f4f0", "#0b2a6b", "#f2c400", "#16181a"], sky: ["#0a1430", "#24407a"], night: true, standCol: "#141824", y0: 300, h: 640, jump: 0.2 + 0.08 * n }) + `<rect y="1000" width="1080" height="920" fill="#245e2a"/>`;
  s += whoV("front", { armL: [n % 2 ? 150 : 40, 10], armR: [n % 2 ? 40 : 150, 10], handL: "fist", handR: "fist", headRot: 4 * Math.sin(l * 0.15), face: { mouth: n ? "grin" : "press", brow: 0.6 } }, C.haaN, 540, 2900, 1.9).replaceAll('fill="#5a3320"', 'fill="#4f8ac4"');
  // contador grande: o 9 cresce e faz zoom no fim
  const z = l >= kNine ? 1 + 0.25 * BZ.out(clamp((l - kNine) / 10)) : 1;
  s += `<g transform="translate(540 960) scale(${f2((1 + 0.18 * pop) * z)})"><circle r="170" fill="#0b0d14" fill-opacity="0.82" stroke="#b8f135" stroke-width="10"/><text y="80" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="250" text-anchor="middle" fill="${n >= 9 ? "#b8f135" : "#f4f4f0"}">${n}</text><text y="150" font-family="Barlow Condensed" font-weight="800" font-size="44" text-anchor="middle" fill="#f4f4f0">GOALS</text></g>`;
  if (pop > 0) s += bola(540 + 300 * Math.cos(n * 2.1), 1000 - 200 * Math.sin(n * 1.3) - 80 * pop, 40, { ang: l * 20 });
  return c.open + s + dust(l, 1920, 14) + c.close + flashRect(pop > 0.6 ? 0.07 : 0) + SHADE(760, 0.45) + (l >= 8 ? badge(2, "9 GOALS · 1 GAME", l - 8) : ""); }

// ---------- 3 · 3/5: prato com coração e fígado (ilustração simples, sem sangue); ele de garfo na mão ----------
function plate(cx, cy, l, kH, kL) { let g = `<ellipse cx="${cx}" cy="${cy + 30}" rx="390" ry="120" fill="#000" fill-opacity="0.25"/><ellipse cx="${cx}" cy="${cy}" rx="380" ry="130" fill="#f4f2ea" stroke="#c8c4b6" stroke-width="6"/><ellipse cx="${cx}" cy="${cy}" rx="290" ry="92" fill="none" stroke="#d8d4c6" stroke-width="4"/>`;
  const hu = BZ.out(clamp((l - kH) / 8)), lu = BZ.out(clamp((l - kL) / 8));
  if (hu > 0) g += `<g transform="translate(${cx - 110} ${cy - 20}) scale(${f2(hu)})"><path d="M0,40 C-90,-10 -70,-90 -20,-80 C0,-76 0,-60 0,-50 C0,-60 0,-76 20,-80 C70,-90 90,-10 0,40 Z" fill="#9a2a3a" stroke="#5a1220" stroke-width="6"/><path d="M-10,-78 q-4,-26 10,-34" stroke="#c8a0a8" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
  if (lu > 0) g += `<g transform="translate(${cx + 120} ${cy - 10}) scale(${f2(lu)})"><path d="M-110,10 Q-100,-60 -10,-50 Q60,-70 110,-20 Q120,30 40,36 Q-60,50 -110,10 Z" fill="#7a3a22" stroke="#3e1a0e" stroke-width="6"/><path d="M-20,-46 Q0,0 -10,34" stroke="#3e1a0e" stroke-width="4" fill="none"/></g>`;
  return g; }
function shDiet(l, len, kH, kL) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1, y0: 0, y1: 30 }], 540, 1200);
  let s = night("nb3", "#5a2a5a", "#120818") + `<rect y="1420" width="1080" height="500" fill="#3a2618"/><rect y="1420" width="1080" height="14" fill="#5a3c26"/>`;
  const F = face(C.haa, { mouth: l > kL + 4 ? "grin" : "o", brow: 0.6, look: [0, 10] }, l, { s: 2.9, hy: 760 + 5 * Math.sin(l * 0.1) }); s += F.svg;
  s += plate(540, 1560, l, kH, kL);
  const fy = 1590 + 6 * Math.sin(l * 0.3); s += `<g transform="translate(960 ${f2(fy)}) rotate(-78)"><rect x="-8" y="-220" width="16" height="260" rx="6" fill="#c8ccd4"/>${[-24, -8, 8, 24].map((x) => `<rect x="${x - 4}" y="-300" width="8" height="90" rx="3" fill="#c8ccd4"/>`).join("")}</g>`;
  return c.open + s + dust(l, 1920, 12) + c.close + SHADE(760, 0.45) + (l >= 6 ? badge(3, "HEART + LIVER", l - 6) : ""); }

// ---------- 4 · 4/5: no sofa, óculos de lente laranja; a luz azul da tela bate na lente e para ----------
function shGlasses(l, len, kG, kB) { const c = cam2(l, len, Math.max(20, kG - 2), { s0: 1.0, s1: 1.06, x0: -20, x1: 10 }, { s0: 1.22, s1: 1.36, x0: -30, x1: 30, y0: 100, y1: 140 }, 540, 1150);
  let s = night("nb4", "#1a2a6a", "#060a20") + `<path d="M60,1380 Q60,1180 200,1180 L880,1180 Q1020,1180 1020,1380 L1020,1700 L60,1700 Z" fill="#5a3a5a"/><rect x="40" y="1500" width="1000" height="260" rx="40" fill="#6a4a6a"/>`;
  const F = face(C.haa, { mouth: "smile", brow: 0.3, look: [0, 12] }, l, { s: 2.9, hy: 820 + 12 * Math.sin(l * 0.18), rot: 3 * Math.sin(l * 0.11) }); s += F.svg;
  const g = BZ.out(clamp((l - kG + 6) / 8)), k = F.k;
  // telefone na frente, luz azul em raios até as lentes
  const px = 540, py = 1580; s += `<rect x="${px - 110}" y="${py - 180}" width="220" height="360" rx="26" fill="#0b0d14" stroke="#3a3f52" stroke-width="6"/><rect x="${px - 92}" y="${py - 160}" width="184" height="320" rx="14" fill="#4aa8ff"/>`;
  const beam = clamp((l - kB + 14) / 10);
  for (const E of [F.eyeL, F.eyeR]) { const tip = lerp(py - 160, E[1] + 30 * k, BZ.out(beam)); if (beam > 0) s += `<path d="M${px - 50},${py - 160} L${f2(E[0] - 40 * k)},${f2(tip)} L${f2(E[0] + 40 * k)},${f2(tip)} L${px + 50},${py - 160} Z" fill="#4aa8ff" fill-opacity="${f2(0.22 + 0.08 * Math.sin(l * 0.5))}"/>`; }
  if (g > 0) { const gy = F.eyeL[1] + (1 - g) * -160; s += `<g opacity="${f2(g)}"><circle cx="${f2(F.eyeL[0])}" cy="${f2(gy)}" r="${f2(70 * k)}" fill="#ff8a1a" fill-opacity="0.55" stroke="#1b1d22" stroke-width="${f2(12 * k)}"/><circle cx="${f2(F.eyeR[0])}" cy="${f2(gy)}" r="${f2(70 * k)}" fill="#ff8a1a" fill-opacity="0.55" stroke="#1b1d22" stroke-width="${f2(12 * k)}"/><path d="M${f2(F.eyeL[0] + 70 * k)},${f2(gy)} L${f2(F.eyeR[0] - 70 * k)},${f2(gy)}" stroke="#1b1d22" stroke-width="${f2(10 * k)}"/></g>`;
    if (beam > 0.9) s += `<circle cx="${f2(F.eyeL[0])}" cy="${f2(gy)}" r="${f2((70 + 10 * Math.sin(l * 0.6)) * k)}" fill="none" stroke="#ffb060" stroke-width="5" stroke-opacity="0.6"/><circle cx="${f2(F.eyeR[0])}" cy="${f2(gy)}" r="${f2((70 + 10 * Math.sin(l * 0.6)) * k)}" fill="none" stroke="#ffb060" stroke-width="5" stroke-opacity="0.6"/>`; }
  return c.open + s + c.close + SHADE(760, 0.45) + (l >= 6 ? badge(4, "BLUE-LIGHT GLASSES", l - 6) : ""); }

// ---------- 5 · 0,5 s de silêncio: o quarto à meia-luz, câmera descendo até o rosto; 5/5: a mão põe a fita, ele dorme (freeze) ----------
function shSleep(l, len, kT, kNose) { const frz = l >= kT + 6 && l < kT + 6 + FRZ, lf = frz ? kT + 6 : l >= kT + 6 + FRZ ? l - FRZ : l;
  const c = cam2(l, len, Math.max(30, kT + 6 + FRZ), { s0: 1.0, s1: 1.14, y0: -160, y1: 40 }, { s0: 1.35, s1: 1.42, x0: 140, x1: 120, y0: 60, y1: 60 }, 540, 1100);
  let s = night("nb5", "#26306a", "#070a1c") + `<rect x="0" y="0" width="1080" height="1920" fill="#0a0f2a" fill-opacity="0.2"/>`;
  s += `<rect x="760" y="200" width="240" height="360" rx="10" fill="#3a4a8a"/><rect x="780" y="220" width="200" height="320" fill="#8ab0f0" fill-opacity="${f2(0.35 + 0.05 * Math.sin(l * 0.05))}"/><path d="M880,220 L880,540 M780,380 L980,380" stroke="#3a4a8a" stroke-width="10"/>`;
  s += `<ellipse cx="380" cy="1220" rx="360" ry="150" fill="#e8e4f4"/>`;
  const br = Math.sin(l * 0.16);
  const F = face(C.haa, { mouth: "press", eyes: "closed", brow: 0.2 }, l, { s: 2.6, hy: 1000 + 4 * br });
  s += `<g transform="rotate(-78 ${f2(F.mouth[0])} 1150)">` + F.svg + (lf >= kT ? tape(F.mouth[0], F.mouth[1], F.k, -4) : "") + `</g>` + `<path d="M0,1420 L620,1400 Q680,1000 1080,780 L1080,1920 L0,1920 Z" fill="#4a5ab0"/><path d="M0,1430 L620,1410 Q690,1010 1080,790" stroke="#6a7ad0" stroke-width="14" fill="none"/>`;
  // a mão chega com a fita e encosta (antes do toque)
  if (lf < kT + 8 && lf > kT - 26) { const u = BZ.io(clamp((lf - (kT - 26)) / 26)), back = lf > kT ? BZ.in(clamp((lf - kT) / 8)) : 0;
    const mx = 540 - 230, my = 1150 + 30; const hx = lerp(1000, mx + 120, u) + 400 * back, hy = lerp(1500, my + 80, u) + 200 * back; s += (lf < kT ? tape(hx - 120, hy - 80, 0.75, -80) : "") + hand(hx, hy, 0.75, -70); }
  // respiração pelo nariz: linhas de ar saindo (depois do "nose")
  if (lf > kT + 8) for (let i = 0; i < 3; i++) { const p = ((l + i * 8) % 24) / 24; s += `<path d="M${f2(330 - 60 * p)},${f2(1080 + i * 18)} q-30,-14 -60,0" stroke="#cfe0ff" stroke-width="6" fill="none" stroke-opacity="${f2(0.6 * (1 - p))}"/>`; }
  s += Array.from({ length: 3 }, (_, i) => { const p = ((l * 1.2 + i * 14) % 42) / 42; return lf > kT + 8 ? `<text x="${f2(420 + 80 * i + 30 * p)}" y="${f2(900 - 200 * p)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(60 + 30 * p)}" fill="#cfe0ff" fill-opacity="${f2(0.7 * (1 - p))}">z</text>` : ""; }).join("");
  return c.open + s + dust(l, 1920, 12, "#cfd8ff") + c.close + (frz ? `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.1 * (1 - (l - kT - 6) / FRZ))}"/>` : "") + SHADE(760, 0.45) + (l >= kT - 10 ? badge(5, "MOUTH TAPE", l - kT + 10) : ""); }

const HOOK = ["HAALAND: 5|WEIRD HABITS", 2];
const S = { leeds: q(SEG[1][0]) - 2, nine: q(SEG[2][0]) - 2, diet: q(SEG[3][0]) - 2, glass: q(SEG[4][0]) - 2, sleep: q(SEG[4][1]) + 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.leeds) { sc = shHook(f, S.leeds); tx = textStatic(HOOK[0], HOOK[1], { size: 118, y: 430, maxW: 900 }); }
  else if (f < S.nine) sc = shLeeds(f - S.leeds, S.nine - S.leeds, q(T_NOR) - 10 - S.leeds);
  else if (f < S.diet) sc = shNine(f - S.nine, S.diet - S.nine, q(T_NINE) - S.nine);
  else if (f < S.glass) sc = shDiet(f - S.diet, S.glass - S.diet, q(T_HEART) - S.diet, q(T_LIVER) - S.diet);
  else if (f < S.sleep) sc = shGlasses(f - S.glass, S.sleep - S.glass, q(T_GLASS) - S.glass, q(T_BLUE) - S.glass);
  else if (f < S.end) sc = shSleep(f - S.sleep, S.end - S.sleep, q(T_TAPE) - S.sleep, q(T_NOSE) - S.sleep);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao rosto da capa (loop)
  if (f < S.end && f >= S.leeds) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("HEART OR|TAPE?", 2, l, { size: 130, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.12"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
