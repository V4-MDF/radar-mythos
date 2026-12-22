// Football Mythos · #140 "Balotelli's House Caught Fire. Then He Did This 😂" — LEVE (~23 s, loop) · história engraçada real.
// Out/2011: fogos no banheiro da casa; dias depois, City 6–1 em Old Trafford, gol dele e a camiseta "WHY ALWAYS ME?".
// Camisas lisas, sem escudo; manchetes de jornal sem texto legível. v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Balotelli's house caught fire. Then he did this.", "October 2011. Fireworks went off inside his bathroom.", "Firefighters. Headlines. Every paper in England.", "Just after, City visit Manchester United.", "He scores the first goal. Then he lifts his shirt.", "City win 6–1. At Old Trafford.", "And his shirt asked one question: Why always me?"];
export const PLAN = [[0.06, 3.05], [3.35, 6.51], [6.81, 9.21], [9.51, 12.01], [12.31, 14.51], [14.81, 17.27], [18.07, 20.97]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).balo, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).balo; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.3 * 24);
const T = { fireworks: 4.6, headlines: 7.58, paper: 8.29, goal: 13.1, lifts: 13.6, why: 19.85 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[5][1]) + 2, q(SEG[6][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.why) + 10, q(T.why) + 28]];
export let DOODLE = 0;
const C = castL1Plain("p140_balo");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c", ORG = "#ff8a2a";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 0, 4, 7, 2, 99];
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


// ---------- peças ----------
const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#d8263a", "#c8102e", "#f4f4f0", "#14161c"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
// fogo de artifício: estoura em t0 no ponto (x, y)
function burst(x, y, l, t0, col = YEL, r0 = 180) { const k = l - t0; if (k < 0 || k > 22) return ""; const u = BZ.out(k / 14), op = 1 - clamp((k - 8) / 14);
  return glow(x, y, r0 * u * 1.3, r0 * u * 1.3, 0.4 * op, col, "b" + x) + Array.from({ length: 14 }, (_, i) => { const a = i * 0.449; const px = x + r0 * u * Math.cos(a), py = y + r0 * u * Math.sin(a) + 2 * k; return `<path d="M${f2(x + r0 * u * 0.55 * Math.cos(a))},${f2(y + r0 * u * 0.55 * Math.sin(a) + 2 * k)} L${f2(px)},${f2(py)}" stroke="${col}" stroke-width="8" stroke-linecap="round" opacity="${f2(op)}"/><circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(14 * (1 - u * 0.4))}" fill="#fff6d0" fill-opacity="${f2(op)}"/>`; }).join(""); }
const smoke = (x, y, l, n = 6) => Array.from({ length: n }, (_, i) => { const p = ((l * 0.02) + i / n) % 1; return `<circle cx="${f2(x + 60 * Math.sin(i * 2 + p * 3))}" cy="${f2(y - 400 * p)}" r="${f2(50 + 90 * p)}" fill="#5a5f6a" fill-opacity="${f2(0.45 * (1 - p))}"/>`; }).join("");
const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-300" y="-260" width="600" height="420" fill="#8a5a3a" stroke="#3a2010" stroke-width="8"/><path d="M-340,-260 L0,-480 L340,-260Z" fill="#5a2a1a" stroke="#2a1008" stroke-width="8"/>` +
  `<rect x="-200" y="-180" width="160" height="140" fill="#ffb040" stroke="#3a2010" stroke-width="8"/><rect x="40" y="-180" width="160" height="140" fill="#2a3a5a" stroke="#3a2010" stroke-width="8"/><rect x="-60" y="10" width="120" height="150" fill="#4a2a18"/></g>`;
const balClose = (l, o = {}) => face(C.bal, { mouth: o.mouth ?? "press", brow: o.brow ?? 0.2, look: o.look ?? [0, 0] }, l, { s: o.s ?? 2.9, hy: o.hy ?? 760, cx: o.cx, armL: o.armL, armR: o.armR, handL: o.handL, handR: o.handR });

// ---------- 0 · gancho = capa: Balotelli impassível, a janela atrás com fogos e fumaça ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  const push = end ? 1.0 + 0.1 * (1 - BZ.io(clamp(l / len))) : b < 3 ? 1.0 + 0.06 * BZ.io(clamp(l / 36)) : 1.06 + 0.18 * BZ.io(clamp((l - 36) / 10));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, 900);
  let s = bg("bgH", "#16244a", "#04060e") + house(540, 880, 1.25) + smoke(330, 560, l) + (end ? burst(830, 640, l, len - 9, YEL, 260) : burst(830, 640, l, -8, YEL, 260) + burst(240, 760, l, 12, ORG, 240) + burst(880, 820, l, 24, "#ff4a6a", 260) + burst(220, 600, l, 36, YEL, 240) + burst(800, 700, l, 48, ORG, 260));
  s += balClose(l, { s: 2.5, hy: 900, mouth: "press", brow: 0.1, look: b === 2 ? [-8, 0] : [0, 0] });
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · outubro de 2011: fogos dentro do banheiro, foguete ricocheteando; ele na porta, impassível ----------
function shBath(l, len) { const kF = q(T.fireworks) - S.bath;
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.1 }], 540, 1000); return c.open + bg("bgB0", "#16244a", "#04060e") + house(540, 1100, 1.4) + smoke(330, 800, l) + c.close + SHADE(720, 0.3) + board("OCTOBER 2011", l, 1700); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.0, s1: 1.1 }], 540, 1100);
  let s = bg("bgB", "#5a7a8a", "#1a2a30") + Array.from({ length: 12 }, (_, i) => `<rect x="${(i % 4) * 270}" y="${400 + Math.floor(i / 4) * 300}" width="266" height="296" fill="${i % 2 ? "#e8f0f0" : "#d8e4e4"}" opacity="0.5"/>`).join("") + `<rect x="80" y="1100" width="360" height="60" rx="14" fill="#c84a2a"/><rect x="80" y="1160" width="360" height="200" fill="#c84a2a" opacity="0.8"/>`;
  s += [0, 1, 2].map((i) => `<path d="M${120 + i * 110},1100 Q${140 + i * 110},${f2(1040 - 40 * Math.abs(Math.sin(k * 0.4 + i)))} ${160 + i * 110},1100Z" fill="${ORG}"/>`).join("");
  const rx = 200 + Math.abs(((k * 38) % 1400) - 700), ry = 600 + Math.abs(((k * 27) % 1000) - 500);
  s += `<g transform="translate(${f2(rx)} ${f2(ry)}) rotate(${f2(k * 40)})"><rect x="-10" y="-50" width="20" height="80" fill="#d8263a"/><path d="M-10,-50 L0,-74 L10,-50Z" fill="#f4f4f0"/><circle cy="40" r="${f2(14 + 6 * Math.sin(k))}" fill="${YEL}"/></g>`;
  s += whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.1, look: [-6, -4] } }, C.bal, 800, 1950, 1.25);
  return c.open + s + smoke(300, 900, k) + c.close + SHADE(720, 0.3) + tag("FIREWORKS. INSIDE.", k - 2, 1720, ORG); }

// ---------- 2 · bombeiros → manchetes → todo jornal da Inglaterra ----------
const paperSheet = (x, y, r, s = 1) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)}) scale(${f2(s)})"><rect x="-160" y="-210" width="320" height="420" fill="#f2efe6" stroke="#8a8a80" stroke-width="5"/><rect x="-130" y="-180" width="260" height="60" fill="#1a1a1a"/>` +
  Array.from({ length: 8 }, (_, i) => `<rect x="-130" y="${-100 + i * 34}" width="${i % 3 ? 260 : 120}" height="14" fill="#9a9a94"/>`).join("") + `<rect x="10" y="-100" width="120" height="120" fill="#5a5f6a"/></g>`;
function shPress(l, len) { const kH = q(T.headlines) - S.press, kP = q(T.paper) - S.press;
  if (l < kH) { const c = camBlock(l, kH, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
    let s = bg("bgF", "#2a1a1a", "#0a0404") + house(540, 1150, 1.2) + smoke(330, 900, l) + whoV("front", { armL: [60, 20], armR: [60, 20], face: { mouth: "shout", brow: 0.8 } }, C.fire, 300, 1950, 1.05);
    s += `<path d="M370,1500 Q520,1250 380,${f2(950 + 20 * Math.sin(l * 0.6))}" stroke="#9ad0ff" stroke-width="26" fill="none" opacity="0.8"/>`;
    return c.open + s + c.close + SHADE(720, 0.3) + tag("FIREFIGHTERS", l - 2, 1720, "#ff8a8a"); }
  const k = l - kH, c = camBlock(k, len - kH, [{ s0: k >= kP - kH ? 1.3 : 1.0, s1: k >= kP - kH ? 1.4 : 1.08 }], 540, 1000);
  let s = bg("bgN", "#3a3d48", "#0c0d10");
  const n = k >= kP - kH ? 9 : 3; for (let i = 0; i < n; i++) { const R = rng(500 + i), p = (k + i * 5) / 40; s += paperSheet(R() * 1080, 1900 - p * 1400 - R() * 300, (R() - 0.5) * 60 + k * (R() - 0.5) * 3, 0.8 + R() * 0.5); }
  return c.open + s + c.close + tag("HEADLINES", k - 2, 1720); }

// ---------- 3 · dia de clássico: estádio vermelho, ele entra de azul ----------
function shDerby(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.5, s1: 1.6 }], 540, 1200) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
  let s = pitch(cl ? "bgD2" : "bgD") + whoV("front", runFront(l * 0.4, { face: { mouth: "press", brow: 0.1 } }), C.bal, 540, 1900, 1.15);
  return c.open + s + c.close + SHADE(720, 0.35) + board("DERBY DAY · AWAY", l, 1700, YEL); }

// ---------- 4 · o gol (rasteiro) → começa a levantar a camisa ----------
function shGoal(l, len) { const kL = q(T.lifts) - S.goal;
  if (l < kL) { const kk = Math.max(2, kL - 22), u = clamp((l - kk) / 10), c = camBlock(l, kL, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = pitch("bgG") + `<path d="M200,1200 L200,820 L880,820 L880,1200" stroke="#f4f4f0" stroke-width="22" fill="none"/>` + whoV("front", { armL: [110, 10], armR: [110, 10], face: { mouth: "o", brow: 0.9 } }, C.mug, 760, 1180, 0.6);
    s += whoV("front", l < kk ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.6 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "press", brow: 0.6 } }, C.bal, 540, 1900, 1.15) + ball(lerp(600, 330, u), lerp(1860, 1150, u), lerp(32, 18, u));
    return c.open + s + c.close + SHADE(720, 0.35) + (u >= 1 ? board("1–0", l - kk - 10, 1700, YEL) : ""); }
  const k = l - kL, c = camBlock(k, len - kL, [{ s0: 1.1, s1: 1.2 }], 540, 950);
  return c.open + bg("bgG2", "#1a3a6a", "#04060e") + balClose(l, { armL: [40, 140], armR: [40, 140], handL: "fist", handR: "fist" }) + shirtLift(clamp(k / 30) * 0.35, 0) + c.close + SHADE(700, 0.35); }
// camisa celeste subindo e revelando a camiseta escura por baixo (rev: 0..1 do texto)
function shirtLift(u, rev) { const top = lerp(1700, 1060, u);
  return `<rect x="330" y="${f2(top)}" width="420" height="${f2(1920 - top)}" fill="#1c2238"/><g opacity="${f2(rev)}"><text x="540" y="${f2(top + 170)}" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="#f4f4f0">WHY</text><text x="540" y="${f2(top + 270)}" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="#f4f4f0">ALWAYS</text><text x="540" y="${f2(top + 370)}" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="#f4f4f0">ME?</text></g>` +
    `<rect x="310" y="${f2(top - 70)}" width="460" height="90" rx="40" fill="#8ec5ea" stroke="#2a5a7a" stroke-width="6"/>`; }

// ---------- 5 · 6–1 em Old Trafford: placar girando, torcedores de vermelho indo embora ----------
function shSix(l, len) { const kc = Math.round(len * 0.55), cl = l >= kc, cnt = Math.min(6, 1 + Math.floor(l / 7)), c = cl ? camBlock(l - kc, len - kc, [{ s0: 1.8, s1: 1.9 }], 540, 1050) : camBlock(l, kc, [{ s0: 1.0, s1: 1.12 }], 540, 1100);
  let s = pitch("bgS") + `<g transform="translate(540 1050)"><rect x="-380" y="-150" width="760" height="300" rx="20" fill="#0b0d14" stroke="#5a5f6a" stroke-width="8"/><text x="-150" y="50" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#d8263a">1</text><text x="0" y="40" font-family="Barlow Condensed" font-weight="800" font-size="110" text-anchor="middle" fill="#9a9aa0">–</text><text x="150" y="50" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#8ec5ea">${cnt}</text></g>`;
  for (let i = 0; i < 6; i++) { const R = rng(600 + i), x = (R() * 1080 + l * (3 + R() * 3) * (i % 2 ? 1 : -1) + 2000) % 1080; s += `<circle cx="${f2(x)}" cy="${f2(1500 + R() * 200)}" r="26" fill="#c8102e"/><rect x="${f2(x - 24)}" y="${f2(1526 + R() * 200)}" width="48" height="80" rx="14" fill="#c8102e"/>`; }
  return c.open + s + c.close + SHADE(720, 0.35) + board("CITY 6–1 · OLD TRAFFORD", l - 2, 1700, YEL); }

// ---------- 6 · a camiseta: WHY ALWAYS ME? (freeze) → fogos → volta à janela do quadro 0 ----------
function shWhy(l, len) { const kE = len - 28, kW = q(T.why) - S.why;
  if (l >= kE) return shHook(l - kE, 28, { end: true });
  const hold = l >= kW + 10 && l < kW + 28, lt = hold ? kW + 10 : l >= kW + 28 ? l - 18 : l, u = BZ.io(clamp(lt / (kW + 4))), rev = BZ.out(clamp((lt - kW) / 8));
  const c = camBlock(lt, kE - 18, [{ s0: 1.0, s1: 1.14 }], 540, 1150);
  let s = bg("bgW", "#1a3a6a", "#04060e") + (l >= kW + 28 ? burst(220, 500, l, kW + 28, YEL) + burst(860, 600, l, kW + 34, ORG) : "") + balClose(lt, { armL: [40, 140], armR: [40, 140], handL: "fist", handR: "fist", mouth: "press", brow: 0.1 }) + shirtLift(0.35 + 0.65 * u, rev);
  return c.open + s + c.close + SHADE(700, 0.3); }

const S = { bath: q(SEG[1][0]) - 2, press: q(SEG[2][0]) - 2, derby: q(SEG[3][0]) - 2, goal: q(SEG[4][0]) - 2, six: q(SEG[5][0]) - 2, why: q(SEG[6][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("HIS HOUSE", 99, { size: 124, y: 320, maxW: 900 }) + textStatic("CAUGHT FIRE", 1, { size: 124, y: 320 + 120, maxW: 900 }).replace(/#b8f135/gi, ORG);
  if (f < S.bath) { sc = shHook(f, S.bath); tx = title(); }
  else if (f < S.press) sc = shBath(f - S.bath, S.press - S.bath);
  else if (f < S.derby) sc = shPress(f - S.press, S.derby - S.press);
  else if (f < S.goal) sc = shDerby(f - S.derby, S.goal - S.derby);
  else if (f < S.six) sc = shGoal(f - S.goal, S.six - S.goal);
  else if (f < S.why) sc = shSix(f - S.six, S.why - S.six);
  else sc = shWhy(f - S.why, N - S.why);
  if (f >= S.bath && f < S.why) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.why) { const l = f - S.why, kE = N - S.why - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[6].toUpperCase(), 6, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
