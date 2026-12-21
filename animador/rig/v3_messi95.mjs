// Football Mythos · #95 "Messi Injected His Own Legs. Why? #1" — PRINCIPAL (~37 s, loop) · série Why Does…? #1
// Hormônio de crescimento na infância (Messi, America TV 2018); Barcelona pagou o tratamento ao contratá-lo aos 13. Narração sem idade, duração nem valor.
// Fechamento trocado do duelo Messi × Ronaldo (já usado no #108) para "Born a genius… or built, one night at a time?". v1 (21/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Messi injected his own legs. Why?", "Rosario, Argentina. He's the smallest boy on every team.", "Doctors find a problem.", "The fix: an injection every single night.", "First his parents gave them. Then he learned to do it himself.", "But the treatment is expensive. His family can't keep paying.", "Then Barcelona sign him at 13… and agree to pay for it.", "He keeps injecting. Keeps dribbling.", "Eight Ballons d'Or. A World Cup.", "Born a genius… or built, one night at a time?", "The needles? Growth hormone.", "His body didn't make enough. They made him grow."];
export const PLAN = [[0.08, 3.0], [3.3, 7.36], [7.66, 8.88], [9.18, 12.02], [12.32, 15.38], [15.68, 18.98], [19.28, 22.8], [23.1, 24.91], [25.21, 27.57], [27.87, 31.11], [31.76, 33.49], [33.79, 36.13]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi95, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi95; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.1 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[10][0]), silence: [q(SEG[9][1]) + 2, q(SEG[10][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(QB) + 6, N - 4]];
export let DOODLE = 0;
const C = castL1Plain("p95_hormonio");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 0, 1, 4, 2, 4, 3, 2, 0, 2, 2, 5];
function caption(f) { if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) { const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: b - a - 6 }); }
  return ""; }
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="560" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1660, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="${LIME}" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540;
  return whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }); }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const bg = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;

// caneta de injeção pequena (sem agulha exposta, nada gráfico)
function pen(x, y, s, r) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)}) scale(${f2(s)})"><rect x="-22" y="-120" width="44" height="200" rx="18" fill="#e8eef4" stroke="#5a6a7a" stroke-width="6"/><rect x="-22" y="-60" width="44" height="50" fill="#5ab0e0"/><rect x="-14" y="80" width="28" height="30" rx="6" fill="#c8ccd4"/><rect x="-26" y="-150" width="52" height="40" rx="10" fill="#5a6a7a"/></g>`; }
// régua/parede de medir altura com marcas
function ruler(x, y0, h, s = 1) { let r = `<rect x="${x - 40 * s}" y="${y0 - h}" width="${80 * s}" height="${h}" fill="#f2e2b0" stroke="#8a6a2a" stroke-width="${6 * s}"/>`;
  for (let i = 0; i <= h; i += 40) r += `<line x1="${x - 40 * s}" y1="${y0 - i}" x2="${x - (i % 200 === 0 ? 0 : 18) * s}" y2="${y0 - i}" stroke="#8a6a2a" stroke-width="${4 * s}"/>`;
  return r; }
const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="6"/><path d="M${f2(x - 12)},${f2(y - 10)} l12,-8 l12,8 l-5,14 l-14,0Z" fill="#111"/>`;
const goldBall = (x, y, r) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f2c40c" stroke="#8a6a08" stroke-width="${f2(r * 0.12)}"/><circle cx="${f2(x - r * 0.3)}" cy="${f2(y - r * 0.3)}" r="${f2(r * 0.25)}" fill="#fff4b0" fill-opacity="0.7"/>`;
const cup = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70,-200 Q-90,-60 -20,-20 L-30,60 L30,60 L20,-20 Q90,-60 70,-200Z" fill="#f2c40c" stroke="#8a6a08" stroke-width="8"/><rect x="-60" y="60" width="120" height="40" rx="8" fill="#3a8a4a" stroke="#1a4a2a" stroke-width="6"/><rect x="-70" y="100" width="140" height="30" rx="6" fill="#f2c40c" stroke="#8a6a08" stroke-width="6"/></g>`;
const lamp = (x, y, on) => `<path d="M${x - 60},${y} L${x + 60},${y} L${x + 30},${y - 80} L${x - 30},${y - 80}Z" fill="#f2c870"/><rect x="${x - 6}" y="${y}" width="12" height="120" fill="#5a4a3a"/>` + (on ? glow(x, y + 40, 260, 200, 0.5, "#ffd890", "lp") : "");

// ---------- 0 · gancho = capa: split vertical, menino com a caneta (esq.) × adulto (dir.); muda a cada 0,5 s ----------
function shHook(l, len, o = {}) { const end = !!o.end, up = end ? 1 : BZ.out(clamp(l / 12)), slide = end ? 0 : clamp((l - 24) / 10), zoomK = end ? 0 : l >= 48 ? 1 : 0;
  const split = lerp(540, 600, BZ.io(slide)) - 60 * BZ.io(zoomK), c = l >= 48 && !end ? camBlock(l - 48, len - 48, [{ s0: 1.3, s1: 1.38 }], 300, 1000) : camBlock(l, end ? len : 48, [{ s0: 1.0, s1: 1.06 }], 540, 1050);
  let s = `<rect width="1080" height="1920" fill="#0e1a3a"/>` + glow(270, 950, 360, 520, 0.4, "#8ab8ff", "a") + glow(810, 950, 360, 520, 0.35, "#ffd890", "b");
  s += `<clipPath id="cL"><rect width="${f2(split)}" height="1920"/></clipPath><clipPath id="cR"><rect x="${f2(split)}" width="${f2(1080 - split)}" height="1920"/></clipPath>`;
  s += `<g clip-path="url(#cR)">` + face(C.m22, { mouth: "press", brow: 0.6, eyes: !end && l >= 26 && l < 30 ? "closed" : undefined, look: [-6, 0] }, l, { s: 2.6, hy: 800, cx: 800 }) + `</g>`;
  s += `<g clip-path="url(#cL)">` + face(C.kid, { mouth: "press", brow: 0.9, look: !end && l >= 12 && l < 24 ? [0, 0] : [6, 0] }, l, { s: 3.0, hy: 760, cx: 280, armR: [lerp(6, 70, up), lerp(-100, 110, up)], handR: "fist" }) + pen(lerp(470, 470, up), lerp(1750, 1330, up), 1.4, -8 + 3 * Math.sin(l * 0.2)) + `</g>`;
  s += `<rect x="${f2(split - 6)}" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.4); }

// ---------- 1 · Rosário: o menor do time, dribla os altos; régua gigante ao lado → close dele junto da régua ----------
const pitch = (id) => bg(id, "#7ac0e8", "#3a7ab0") + `<path d="M0,860 Q300,800 600,840 T1080,820 L1080,1100 L0,1100Z" fill="#3a6a3a"/><rect y="1060" width="1080" height="860" fill="#4a9a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1100 + i * 170}" width="1080" height="80" fill="#55a845"/>`).join("");
function shRosario(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -30, x1: 30 }], 540, 1400), x = 540 + 120 * Math.sin(l * 0.12);
    let s = pitch("bgP") + ruler(960, 1880, 1300, 1.2) + whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "grin", brow: 0.5, look: [-8, 0] } }, C.tall1, 230, 1860, 1.55) + whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "o", brow: 0.6, look: [8, 0] } }, C.tall2, 760, 1860, 1.55);
    s += whoV("front", runFront(l * 0.45, { face: { mouth: "press", brow: 0.8 } }), C.kid, x, 1880, 0.95) + ball(x + 50 + 12 * Math.sin(l * 0.9), 1860, 26);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("ROSARIO", l - 3, 1720, "#9adfff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
  let s = pitch("bgP2") + ruler(780, 1900, 1500, 1.6) + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.9, look: [12, -8] } }, C.kid, 480, 1900, 1.35);
  s += `<path d="M620,${f2(1900 - 1.35 * 880)} L760,${f2(1900 - 1.35 * 880)}" stroke="${RED}" stroke-width="10"/>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("THE SMALLEST", k - 3, 1720, "#9adfff"); }

// ---------- 2 · consultório: médico mede o menino na parede ----------
function shDoctor(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1250);
  let s = bg("bgD", "#3ab8d0", "#063a5a") + `<rect y="1600" width="1080" height="320" fill="#1a6a8a"/>` + ruler(430, 1880, 1500, 1.3);
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.7, look: [8, 0] } }, C.kid, 560, 1890, 1.25);
  s += whoV("front", { armL: [6, -100], armR: [80, 40], face: { mouth: "press", brow: 0.9, look: [-10, 4] } }, C.doc, 900, 1890, 1.05) + `<rect x="480" y="${f2(1890 - 1.25 * 880 - 10 + 6 * Math.sin(l * 0.3))}" width="200" height="16" rx="6" fill="#5a6a7a"/>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("A PROBLEM", l - 3, 1720, "#ff9a7a"); }

// ---------- 3 · toda noite: quarto com abajur e relógio → close do relógio + calendário virando ----------
function clock(x, y, r, t) { const a1 = t * 0.05, a2 = t * 0.6;
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4f0e0" stroke="#3a2a18" stroke-width="${r * 0.08}"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="${f2(x + Math.cos(i * 0.5236) * r * 0.8)}" y1="${f2(y + Math.sin(i * 0.5236) * r * 0.8)}" x2="${f2(x + Math.cos(i * 0.5236) * r * 0.9)}" y2="${f2(y + Math.sin(i * 0.5236) * r * 0.9)}" stroke="#3a2a18" stroke-width="${r * 0.04}"/>`).join("") +
    `<line x1="${x}" y1="${y}" x2="${f2(x + Math.sin(a1) * r * 0.5)}" y2="${f2(y - Math.cos(a1) * r * 0.5)}" stroke="#14161c" stroke-width="${r * 0.07}" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${f2(x + Math.sin(a2) * r * 0.75)}" y2="${f2(y - Math.cos(a2) * r * 0.75)}" stroke="${RED}" stroke-width="${r * 0.04}" stroke-linecap="round"/>`; }
const night = (id) => bg(id, "#2a3a7a", "#060a1e") + `<rect x="680" y="300" width="300" height="380" fill="#0a1236" stroke="#5a4a3a" stroke-width="16"/><circle cx="880" cy="400" r="50" fill="#f4f0d0"/><circle cx="900" cy="385" r="46" fill="#0a1236"/>` + `<rect y="1500" width="1080" height="420" fill="#2a1e3a"/>`;
function shNight(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
    let s = night("bgN") + lamp(200, 1300, true) + clock(540, 560, 110, l * 3) + `<rect x="280" y="1440" width="620" height="200" rx="30" fill="#5a7ab8"/><rect x="260" y="1380" width="160" height="100" rx="30" fill="#f4f4f0"/>`;
    s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.7, look: [6, 0] } }, C.kid, 600, 1880, 1.1);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("EVERY NIGHT", l - 3, 1730, "#ffd890"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1000), day = Math.min(365, Math.floor(k * 9));
  let s = night("bgN2") + clock(540, 760, 280, 200 + k * 14);
  s += `<g transform="translate(540 1400)"><rect x="-220" y="-150" width="440" height="300" rx="16" fill="#f4f4f0" stroke="#3a2a18" stroke-width="8"/><rect x="-220" y="-150" width="440" height="80" rx="16" fill="${RED}"/><text y="100" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#14161c">${Math.floor(day / 2) * 2 + 1}</text><text y="-92" font-family="Barlow Condensed" font-weight="700" font-size="48" text-anchor="middle" fill="#f4f4f0">NIGHT</text></g>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

// ---------- 4 · primeiro os pais aplicavam → depois ele sozinho com a caneta ----------
function shParents(l, len) { const kc = Math.round(len * 0.48);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1350);
    let s = night("bgQ") + lamp(140, 1250, true) + `<rect x="300" y="1500" width="480" height="200" rx="30" fill="#5a7ab8"/>`;
    s += whoV("front", { armL: [6, -100], armR: [40, 20], face: { mouth: "press", brow: 0.5, look: [8, 6] }, headRot: 6 }, C.dad, 230, 1890, 1.1) + whoV("front", { armL: [60, 60], armR: [6, -100], face: { mouth: "grin", brow: 0.4, look: [-8, 6] }, headRot: -6 }, C.mom, 850, 1890, 1.08);
    s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.8, look: [8, 0] } }, C.kid, 540, 1900, 0.95) + pen(700, 1300, 0.9, 30);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("FIRST: HIS PARENTS", l - 3, 1730, "#ffd890"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000), click = k > 14 && k < 20;
  let s = night("bgQ2") + lamp(160, 1100, true) + face(C.kid, { mouth: "press", brow: 1.0, look: [10, 8] }, l, { s: 2.8, hy: 780, armR: [60, 110], handR: "fist" }) + pen(800, 1260 + (click ? 10 : 0), 1.5, -20);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("THEN: HIMSELF", k - 3, 1720, "#9adfff"); }

// ---------- 5 · caro demais: mesa da cozinha com contas, pai com a mão na testa → pilha de contas crescendo ----------
function bill(x, y, r, i) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)})"><rect x="-130" y="-90" width="260" height="180" fill="#f4f0e0" stroke="#8a8070" stroke-width="5"/><rect x="-110" y="-70" width="120" height="18" fill="#8a8070"/><rect x="-110" y="-30" width="200" height="12" fill="#c8c0b0"/><rect x="-110" y="0" width="160" height="12" fill="#c8c0b0"/><text x="100" y="70" font-family="Barlow Condensed" font-weight="800" font-size="60" text-anchor="end" fill="${RED}">$$$</text></g>`; }
function shBills(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1250);
    let s = bg("bgK", "#e0a050", "#5a2a0a") + `<rect y="1450" width="1080" height="470" fill="#7a4a2a"/>`;
    s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 1.0, eyes: "closed" }, headRot: 10 }, C.dad, 540, 1700, 1.3);
    s += `<rect x="40" y="1440" width="1000" height="70" rx="12" fill="#8a5a32" stroke="#4a2a12" stroke-width="6"/>` + [0, 1, 2, 3].map((i) => bill(260 + i * 180, 1410 - i * 6, -10 + i * 7, i)).join("");
    return c.open + s + c.close + SHADE(720, 0.4) + tag("TOO EXPENSIVE", l - 3, 1720, "#ff9a7a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1200), n = Math.min(9, 2 + Math.floor(k / 4));
  let s = bg("bgK2", "#c86a2a", "#3a1404") + `<rect y="1500" width="1080" height="420" fill="#7a4a2a"/>`;
  for (let i = 0; i < n; i++) s += bill(540 + 30 * Math.sin(i * 2.1), 1440 - i * 70, -8 + 16 * Math.sin(i * 1.3), i);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("CAN'T KEEP PAYING", k - 3, 1720, "#ff9a7a"); }

// ---------- 6 · Barcelona contrata aos 13 e paga: avião cruzando o oceano → menino com mala maior que ele ----------
function shPlane(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.06 }], 540, 1000), u = clamp(l / kc);
    let s = bg("bgO", "#ffb070", "#3a5ab0") + `<rect y="1100" width="1080" height="820" fill="#1a5a9a"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${f2((i * 170 - l * 5) % 1200 + 40)},${1180 + i * 80} q40,-14 80,0" stroke="#bfe6ff" stroke-width="6" fill="none" stroke-opacity="0.6"/>`).join("");
    s += `<path d="M${f2(lerp(100, 980, u))},${f2(lerp(820, 640, u))} Q540,560 1000,620" stroke="#fff" stroke-width="6" stroke-dasharray="20 16" fill="none" stroke-opacity="0.6"/>`;
    s += `<g transform="translate(${f2(lerp(100, 980, u))} ${f2(lerp(820, 640, u))}) rotate(-6) scale(1.2)"><path d="M-170,0 Q-150,-28 0,-28 L150,-20 Q190,-10 150,10 L0,16 Q-150,16 -170,0Z" fill="#f4f4f0" stroke="#5a5f6a" stroke-width="5"/><path d="M-20,-6 L-90,90 L-40,90 L60,-4Z" fill="#c8ccd4"/><path d="M110,-18 L160,-90 L180,-90 L160,-12Z" fill="#2a4aa8"/></g>`;
    s += `<text x="140" y="1500" font-family="Barlow Condensed" font-weight="800" font-size="70" fill="#f4f4f0" fill-opacity="0.8">ROSARIO</text><text x="940" y="1500" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="end" fill="#f4f4f0" fill-opacity="0.8">BARCELONA</text>`;
    return c.open + s + c.close + SHADE(720, 0.4) + tag("AGE 13", l - 3, 1720, "#ffd890"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
  let s = bg("bgO2", "#3a8ad8", "#0a1e5a") + `<rect y="1500" width="1080" height="420" fill="#2a5aa8"/>`;
  s += whoV("front", { armL: [6, -100], armR: [30, -40], handR: "fist", face: { mouth: "press", brow: 0.6, look: [-6, 0] } }, C.kid, 420, 1880, 1.1);
  s += `<g transform="translate(700 1880)"><rect x="-150" y="-620" width="300" height="620" rx="30" fill="#a84a2a" stroke="#4a1a0a" stroke-width="10"/><rect x="-60" y="-680" width="120" height="70" rx="20" fill="none" stroke="#4a1a0a" stroke-width="16"/><rect x="-150" y="-420" width="300" height="20" fill="#4a1a0a"/></g>`;
  s += `<g transform="translate(540 760)"><rect x="-300" y="-90" width="600" height="180" rx="20" fill="#14161c" fill-opacity="0.85" stroke="${YEL}" stroke-width="6"/><text y="30" font-family="Barlow Condensed" font-weight="800" font-size="84" text-anchor="middle" fill="${YEL}">CLUB PAYS ✓</text></g>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

// ---------- 7 · continua: clique da caneta → treino driblando (2 cortes) ----------
function shKeep(l, len) { const kc = Math.round(len * 0.42);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.4, s1: 1.5 }], 600, 1100);
    return c.open + night("bgR") + lamp(200, 1100, true) + pen(600, 1100, 2.4, -30 + 6 * Math.sin(l * 0.4)) + c.close + SHADE(720, 0.4) + tag("KEEPS INJECTING", l - 2, 1720, "#9adfff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08, x0: -40, x1: 40 }], 540, 1400), x = 540 + 160 * Math.sin(k * 0.2);
  let s = pitch("bgR2") + whoV("front", runFront(k * 0.5, { face: { mouth: "grin", brow: 0.6 } }), C.kid, x, 1880, 1.2) + ball(x + 50, 1860, 30);
  for (let i = 0; i < 4; i++) { const cx = 200 + i * 230; s += `<path d="M${cx},1700 l-34,80 l68,0 Z" fill="#ff7a1a"/>`; }
  return c.open + s + c.close + SHADE(720, 0.4) + tag("KEEPS DRIBBLING", k - 2, 1720, LIME); }

// ---------- 8 · 8 Bolas de Ouro + Copa: adulto com 8 bolas douradas genéricas e taça genérica ----------
function shTrophies(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = camBlock(k, cl ? len - kc : kc, [{ s0: cl ? 1.5 : 1.0, s1: cl ? 1.6 : 1.06 }], cl ? 760 : 540, cl ? 1150 : 1250);
  let s = bg("bgT", "#3a5ab8", "#0a1030") + glow(540, 1000, 600, 600, 0.45, "#ffe27a", "t") + whoV("front", { armL: [6, -100], armR: [60, 120], handR: "fist", face: { mouth: "grin", brow: 0.5, eyes: "happy" } }, C.m22, 380, 1900, 1.2);
  const n = Math.min(8, 1 + Math.floor(l / 4)); for (let i = 0; i < n; i++) { const a = i * 0.785, r = 200; s += goldBall(760 + Math.cos(a + l * 0.02) * r * 0.9, 900 + Math.sin(a + l * 0.02) * r, 46); }
  s += cup(760, 1500, 1.4);
  return c.open + s + dust(l, 12, "#ffe8a0") + c.close + SHADE(720, 0.4) + tag(cl ? "+ A WORLD CUP" : `${n} BALLONS D'OR`, k - 2, 1720, YEL); }

// ---------- 9 · pergunta: nasceu gênio ou foi construído? menino com a caneta × adulto com a taça ----------
function shBorn(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, k = sw ? l - kc : l, c = camBlock(k, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.05 }], sw ? 270 : 540, sw ? 1150 : 1100);
  let s = `<rect width="540" height="1920" fill="#1a3a8a"/><rect x="540" width="540" height="1920" fill="#c8901a"/>` + glow(270, 1000, 320, 520, 0.35, "#9adfff", "l") + glow(810, 1000, 320, 520, 0.4, "#ffe27a", "r");
  s += whoV("front", { armL: [6, -100], armR: [60, 110], handR: "fist", face: { mouth: "press", brow: 0.8, look: [8, 0] } }, C.kid, 270, 1900, 1.25) + pen(400, 1320, 0.9, -20);
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "grin", brow: 0.5, look: [-8, 0] } }, C.m22, 810, 1900, 1.1) + cup(940, 1500, 0.7);
  s += `<rect x="532" width="16" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + SHADE(720, 0.45) + tag("BORN OR BUILT?", l - 4, 1730, YEL); }

// ---------- 10–11 · a resposta: hormônio de crescimento; marcas na parede subindo → freeze → volta ao quadro 0 ----------
function shGrow(l, len, kF) { const kc2 = q(SEG[11][0]) - q(SEG[10][0]), c = l >= kc2 ? camBlock(l - kc2, len - kc2, [{ s0: 1.35, s1: 1.45 }], 700, 1250) : camBlock(l, kc2, [{ s0: 1.0, s1: 1.06 }], 540, 1200), u = clamp(l / kF);
  let s = bg("bgG", "#f09a20", "#5a1e04") + `<rect x="300" y="300" width="480" height="1600" fill="#ffc850" stroke="#b86a10" stroke-width="8"/>`;
  const marks = 7; for (let i = 0; i < marks; i++) { const v = clamp(u * marks - i); if (v <= 0) continue; const y = 1700 - i * 170;
    s += `<line x1="380" y1="${y}" x2="${f2(380 + 300 * BZ.out(v))}" y2="${y}" stroke="#2a4aa8" stroke-width="10" stroke-linecap="round"/><text x="${f2(400 + 300 * BZ.out(v))}" y="${y - 14}" font-family="Barlow Condensed" font-weight="700" font-size="48" fill="#2a4aa8" fill-opacity="${f2(v)}">${8 + i}</text>`; }
  const h = lerp(0.9, 1.35, BZ.io(u));
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: u >= 1 ? "grin" : "press", brow: 0.6, look: [6, -8] } }, u > 0.6 ? C.m22 : C.kid, 820, 1900, h);
  return c.open + s + c.close + SHADE(720, 0.4) + tag(l < kF * 0.5 ? "GROWTH HORMONE" : "THEY MADE HIM GROW", l - 2, 1730, YEL); }

const S = { ros: q(SEG[1][0]) - 2, doc: q(SEG[2][0]) - 2, nig: q(SEG[3][0]) - 2, par: q(SEG[4][0]) - 2, bil: q(SEG[5][0]) - 2, pla: q(SEG[6][0]) - 2, kee: q(SEG[7][0]) - 2, tro: q(SEG[8][0]) - 2, bor: q(SEG[9][0]) - 2, gro: q(SEG[10][0]) - 2, end: q(SEG[11][1]) + 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.ros) { sc = shHook(f, S.ros); tx = textStatic("WHY THE NEEDLE?", 2, { size: 120, y: 330, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("#1", 99, { size: 64, y: 330 + 110, maxW: 900 }); }
  else if (f < S.doc) sc = shRosario(f - S.ros, S.doc - S.ros);
  else if (f < S.nig) sc = shDoctor(f - S.doc, S.nig - S.doc);
  else if (f < S.par) sc = shNight(f - S.nig, S.par - S.nig);
  else if (f < S.bil) sc = shParents(f - S.par, S.bil - S.par);
  else if (f < S.pla) sc = shBills(f - S.bil, S.pla - S.bil);
  else if (f < S.kee) sc = shPlane(f - S.pla, S.kee - S.pla);
  else if (f < S.tro) sc = shKeep(f - S.kee, S.tro - S.kee);
  else if (f < S.bor) sc = shTrophies(f - S.tro, S.bor - S.tro);
  else if (f < S.gro) sc = shBorn(f - S.bor, S.gro - S.bor);
  else if (f < S.end) sc = shGrow(f - S.gro, S.end - S.gro, q(SEG[11][0]) + 20 - S.gro);
  else sc = shHook(f - S.end, N - S.end, { end: true });
  if (f >= S.ros && f < S.end) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) tx += text("THEY MADE HIM GROW.", 3, f - S.end, { size: 110, y: 330, maxW: 900, style: "blur", stagger: 1 });
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.16"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
