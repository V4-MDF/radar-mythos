// Football Mythos · #57 "Whose Name Was on Beckham's Boots?" — PRINCIPAL (~40 s, loop) · objeto com história.
// Wimbledon × United, 17/08/1996: o gol do meio-campo com chuteiras feitas para Charlie Miller (Rangers). Chuteira lisa, sem marca; o nome fica tarjado até o payoff.
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Whose name was on Beckham's boots here?", "August 1996. Opening day. He is 21.", "He needs new boots. Only one pair fits.", "But they weren't made for him. Another player's name is stitched on the tongue.", "Against Wimbledon, United already lead 2–0. Late on.", "Ball at his feet. On the halfway line.", "He looks up. The keeper is off his line.", "He shoots. It drops over Neil Sullivan. 3–0.", "A star is born. In someone else's boots.", "Beckham or Ronaldo: who'd you trust from halfway?", "The name? Charlie. Rangers' Charlie Miller. Charlie Miller's name, on Beckham's boots."];
export const PLAN = [[0.08, 2.34], [2.66, 6.86], [7.18, 9.8], [10.12, 14.0], [14.32, 17.86], [18.18, 20.18], [20.5, 22.73], [23.6, 26.52], [26.84, 29.64], [29.96, 32.58], [32.9, 38.2]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).beckham, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).beckham; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.4 * 24);
const T = { keeper: 21.13, shoots: 23.63, drops: 24.43, three: 25.95, charlie: 33.8 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[6][1]) + 2, q(SEG[7][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.shoots) + 2, q(T.shoots) + 20]];
export let DOODLE = 0;
const C = castL1Plain("p57_beckham");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 6, 4, 8, 5, 6, 6, 7, 1, 0, 99];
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
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#d8263a", "#f4f4f0", "#1a2a5a", "#f2c40c"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
// chuteira lisa preta, vista de lado; tongue = língua com nome: rev 0 tarja, 1 nome visível; shake tremor da tarja
function boot(x, y, s, rot, rev = 0, shake = 0) { const sh = shake ? 4 * Math.sin(FR * 1.7) : 0;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><path d="M-220,40 Q-230,-40 -150,-60 L-40,-80 Q0,-180 60,-170 L120,-160 Q150,-60 210,-20 Q250,10 240,50 Q100,80 -220,40Z" fill="#14161c" stroke="#000" stroke-width="8"/>` +
    `<path d="M-200,40 Q0,70 240,48" stroke="#f4f4f0" stroke-width="14" fill="none"/>` + [-150, -80, -10, 60, 130, 190].map((xx) => `<rect x="${xx - 10}" y="58" width="20" height="30" rx="6" fill="#5a5f6a"/>`).join("") +
    `<path d="M-20,-120 L120,-200 L150,-130 L20,-60Z" fill="#2a2d34" stroke="#000" stroke-width="6"/>` +
    `<g transform="rotate(-28 70 -140)"><text x="70" y="-126" font-family="Barlow Condensed" font-weight="800" font-size="44" text-anchor="middle" fill="#f4f4f0" opacity="${f2(rev)}">CHARLIE</text>` +
    `<rect x="${f2(-5 + sh)}" y="-166" width="150" height="50" rx="6" fill="#0a0a0c" opacity="${f2(1 - rev)}"/></g></g>`; }
const flashes = (l, n = 7) => Array.from({ length: n }, (_, i) => { const R = rng(70 + i), on = (l + Math.floor(R() * 9)) % 10 < 2; return on ? `<circle cx="${f2(60 + R() * 960)}" cy="${f2(650 + R() * 400)}" r="${f2(30 + R() * 20)}" fill="#fffbe8" fill-opacity="0.9"/>` : ""; }).join("");

// ---------- 0 · gancho = capa: Beckham gritando, a chuteira em primeiro plano com o nome tarjado. A cada 0,5 s: chute termina → grito → push-in na língua → tarja treme ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 1 : Math.min(4, Math.floor(l / 12));
  const up = 1;
  const push = end ? 1.0 + 0.12 * (1 - BZ.io(clamp(l / len))) : b < 2 ? 1.0 + 0.04 * BZ.io(clamp(l / 24)) : b === 2 ? 1.04 + 0.4 * BZ.io(clamp((l - 24) / 10)) : 1.44 - 0.3 * BZ.io(clamp((l - 36) / Math.max(1, len - 36)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], b >= 2 && !end ? 780 : 540, b >= 2 && !end ? 1450 : 1000);
  let s = bg("bgH", "#7a0c1a", "#1a0206") + glow(540, 900, 560, 520, 0.4, "#ffb070", "h");
  s += face(C.bk, { mouth: end ? (l > len - 10 ? "open" : "shout") : b >= 1 ? "shout" : "open", brow: 0.8, look: [0, 0] }, l, { s: 2.8, hy: 760, armL: [110, 0], armR: [110, 0], handL: "open", handR: "open" });
  s += boot(780, lerp(1800, 1560, up), 1.6, -18, 0, b >= 3 && !end);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · agosto de 1996, 1º dia, 21 anos: vestiário, Beckham com a chuteira nova ----------
const locker = (id) => bg(id, "#3a4a5a", "#0c1016") + Array.from({ length: 6 }, (_, i) => `<rect x="${60 + i * 165}" y="560" width="150" height="820" rx="8" fill="#5a6a7a" stroke="#2a3038" stroke-width="6"/><circle cx="${110 + i * 165}" cy="900" r="10" fill="#2a3038"/>`).join("") + `<rect y="1380" width="1080" height="540" fill="#4a3a2a"/>`;
function shLocker(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.6, s1: 1.7 }], 540, 1000) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -40, x1: 40 }], 540, 1300);
  let s = locker(cl ? "bgL2" : "bgL") + whoV("front", { armL: [30, 90], armR: [30, 90], handL: "open", handR: "open", face: { mouth: "smile", brow: 0.3, look: [0, 8] } }, C.bk, 540, 1950, 1.15) + boot(560, 1520, 0.6, -6 + 4 * Math.sin(l * 0.15));
  return c.open + s + c.close + SHADE(720, 0.35) + (cl ? board("AGE 21", k - 2, 1700, YEL) : board("AUGUST 1996", l, 1700)); }

// ---------- 2 · precisa de chuteira nova: caixas lisas caindo da prateleira, só uma brilha ----------
const box = (x, y, rot, glowA = 0) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})">${glowA ? `<ellipse rx="230" ry="150" fill="#fff3a0" fill-opacity="${f2(0.4 * glowA)}"/>` : ""}<rect x="-150" y="-80" width="300" height="160" rx="8" fill="#c8b48a" stroke="#5a4a2a" stroke-width="6"/><rect x="-150" y="-80" width="300" height="40" fill="#a8946a" stroke="#5a4a2a" stroke-width="6"/></g>`;
function shBoxes(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12 }], 540, 1100);
  let s = bg("bgX", "#4a3a5a", "#100a14") + `<rect x="80" y="560" width="920" height="24" fill="#6a4a2a"/><rect x="80" y="900" width="920" height="24" fill="#6a4a2a"/>`;
  for (let i = 0; i < 6; i++) { const t0 = i * 5, a = Math.max(0, l - t0), R = rng(30 + i), x0 = 200 + (i % 3) * 340, y0 = i < 3 ? 480 : 820, fy = Math.min(1650 - (i % 2) * 120, y0 + a * a * 1.8);
    s += box(x0 + (fy > y0 ? (R() - 0.5) * 120 * clamp(a / 20) : 0), fy, fy > y0 ? (R() - 0.5) * 60 * clamp(a / 20) : 0); }
  s += box(540, 1250, 0, 0.6 + 0.4 * Math.sin(l * 0.3)) + boot(540, 1240, 0.7, -4);
  return c.open + s + c.close + SHADE(720, 0.3) + tag("ONLY ONE PAIR FITS", l - 14, 1720, YEL); }

// ---------- 3 · não eram dele: etiqueta riscada → agulha bordando a língua (tarjada) ----------
function shName(l, len) { const kc = Math.round(len * 0.4);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 900);
    let s = bg("bgN", "#4a3a5a", "#100a14") + face(C.bk, { mouth: "press", brow: -0.7, look: [0, 8] }, l, { s: 2.8, hy: 760, armL: [6, -100], armR: [6, -100] }) + box(540, 1520, -4) +
      `<g transform="translate(540 1520) rotate(-4)"><rect x="-110" y="-20" width="220" height="60" fill="#f4f0e4"/><path d="M-90,10 q20,-10 40,0 t40,0 t40,0 t40,0" stroke="#3a3a4a" stroke-width="5" fill="none"/><path d="M-100,${f2(10)} L${f2(-100 + 200 * clamp((l - 6) / 8))},10" stroke="${RED}" stroke-width="10"/></g>`;
    return c.open + s + c.close + SHADE(700, 0.35) + tag("NOT HIS BOOTS", l - 10, 1720, "#ff8a8a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.15 }], 540, 1000), ny = Math.sin(k * 0.7);
  let s = bg("bgN2", "#2a1a3a", "#06040a") + boot(470, 1150, 2.6, -18, 0) + `<g transform="translate(${f2(640 + 20 * Math.sin(k * 0.25))} ${f2(640 + 40 * ny)}) rotate(20)"><rect x="-5" y="-260" width="10" height="260" fill="#c8ccd4"/><path d="M0,0 Q40,80 120,120" stroke="#f4f4f0" stroke-width="4" fill="none"/></g>`;
  return c.open + s + c.close + tag("ANOTHER NAME", k - 4, 1720, YEL); }

// ---------- 4 · contra o Wimbledon, 2–0, fim de jogo: placar genérico e relógio correndo ----------
function shScore(l, len) { const kc = Math.round(len * 0.55), cl = l >= kc, c = cl ? camBlock(l - kc, len - kc, [{ s0: 1.35, s1: 1.45 }], 540, 1150) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
  let s = pitch(cl ? "bgS2" : "bgS") + `<g transform="translate(540 1000)"><rect x="-430" y="-150" width="860" height="300" rx="20" fill="#0b0d14" stroke="#5a5f6a" stroke-width="8"/>` +
    `<text x="-200" y="40" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#f4f4f0">WIMBLEDON</text><text x="80" y="40" font-family="Barlow Condensed" font-weight="800" font-size="110" text-anchor="middle" fill="${YEL}">0–2</text><text x="270" y="40" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#f4f4f0">UTD</text></g>`;
  const a = l * 0.25; s += `<g transform="translate(540 1330)"><circle r="90" fill="#f4f4f0" stroke="#14161c" stroke-width="10"/><path d="M0,0 L0,-66" stroke="#14161c" stroke-width="8"/><path d="M0,0 L${f2(70 * Math.sin(a))},${f2(-70 * Math.cos(a))}" stroke="${RED}" stroke-width="8" stroke-linecap="round"/></g>`;
  return c.open + s + c.close + SHADE(720, 0.35) + board("2–0 · LATE ON", l - 4, 1700, YEL); }

// ---------- 5 · bola nos pés, na linha do meio-campo: câmera desce até ele ----------
function shHalf(l, len) { const u = BZ.io(clamp(l / len)), c = camBlock(l, len, [{ s0: 0.9, s1: 1.4, y0: -260, y1: 0 }], 540, 1500);
  let s = pitch("bgH2") + `<path d="M0,1500 L1080,1500" stroke="#f4f4f0" stroke-width="10"/><ellipse cx="540" cy="1500" rx="380" ry="110" stroke="#f4f4f0" stroke-width="8" fill="none"/>`;
  s += whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "press", brow: 0.5, look: [0, -4] } }, C.bk, 540, 1880, 1.1) + ball(600, 1860, 32);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("HALFWAY LINE", l - 6, 1720, YEL); }

// ---------- 6 · levanta a cabeça → o goleiro adiantado ----------
function shLook(l, len) { const kK = q(T.keeper) - S.look;
  if (l < kK) { const c = camBlock(l, kK, [{ s0: 1.5, s1: 1.7 }], 540, 760); return c.open + bg("bgE", "#7a0c1a", "#1a0206") + face(C.bk, { mouth: "press", brow: 0.9, look: [0, -8] }, l, { s: 2.8, hy: 760, armL: [6, -100], armR: [6, -100] }) + c.close + SHADE(700, 0.35); }
  const k = l - kK, c = camBlock(k, len - kK, [{ s0: 1.0, s1: 1.15 }], 540, 1200);
  let s = pitch("bgK", ["#0b1a3a", "#2a4a8a"], ["#1a2a5a", "#f2c40c", "#f4f4f0", "#14161c"]) + `<path d="M300,1300 L300,980 L780,980 L780,1300" stroke="#f4f4f0" stroke-width="16" fill="none"/>`;
  s += whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "smile", brow: 0.2 } }, C.sul, 540, 1800, 0.95);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("KEEPER OFF HIS LINE", k - 2, 1720, YEL); }

// ---------- 7 · chuta (freeze no contato) → bola em arco sobre o Sullivan → 3–0 ----------
function shShot(l, len) { const kS = q(T.shoots) - S.shot, kD = q(T.drops) - S.shot, hold = l >= kS + 2 && l < kS + 20, lt = hold ? kS + 2 : l >= kS + 20 ? l - 18 : l;
  if (lt < kS + 6) { const c = camBlock(lt, kS + 6, [{ s0: 1.3, s1: 1.45 }], 760, 1500);
    let s = pitch("bgT") + `<path d="M0,1500 L1080,1500" stroke="#f4f4f0" stroke-width="10"/>` + whoV("front", lt < kS - 4 ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, C.bk, 540, 1880, 1.1);
    s += boot(760, 1640, 0.9, -30 * clamp((lt - kS + 4) / 6), 0) + ball(lerp(840, 870, clamp((lt - kS) / 4)), lerp(1620, 1560, clamp((lt - kS) / 4)), 34);
    return c.open + s + c.close + SHADE(720, 0.35); }
  const k = lt - kS - 6, ln = len - 18 - kS - 6, u = clamp(k / Math.max(1, kD - kS + 8)), c = camBlock(k, ln, [{ s0: 1.0, s1: 1.1 }], 540, 1100);
  let s = pitch("bgT2", ["#0b1a3a", "#2a4a8a"], ["#1a2a5a", "#f2c40c", "#f4f4f0", "#14161c"]) + `<path d="M300,1300 L300,980 L780,980 L780,1300" stroke="#f4f4f0" stroke-width="16" fill="none"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${300 + i * 60},980 L${300 + i * 60},1300" stroke="#e8e8e8" stroke-width="2" opacity="0.4"/>`).join("");
  const back = BZ.io(clamp((k - 4) / 20));
  s += whoV("front", { armL: [lerp(40, 160, back), 0], armR: [lerp(40, 160, back), 0], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9, look: [0, -8] } }, C.sul, lerp(540, 560, back), lerp(1800, 1330, back), lerp(0.95, 0.6, back));
  s += ball(lerp(540, 600, u), lerp(1900, 1150, u) - 900 * Math.sin(Math.PI * u), lerp(30, 16, u));
  if (u >= 1) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.3 * clamp(1 - (k - kD + kS - 2) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.35) + (u >= 1 ? board("3–0", k - (kD - kS + 8), 1700, YEL) : ""); }

// ---------- 8 · nasce uma estrela: braços abertos, flashes ----------
function shStar(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.15 }], 540, 1100);
  return c.open + pitch("bgR") + whoV("front", { armL: [110, 0], armR: [110, 0], handL: "open", handR: "open", face: { mouth: "grin", brow: 0.6 } }, C.bk, 540, 1900, 1.25) + flashes(l) + c.close + SHADE(720, 0.35) + tag("A STAR IS BORN", l - 6, 1720, YEL); }

// ---------- 9 · duelo: Beckham × Ronaldo na linha do meio-campo ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.08 }], 540, sw ? 1000 : 1100);
  let s = `<rect width="540" height="1920" fill="${sw ? "#7a0c1a" : "#c8102e"}"/><rect x="540" width="540" height="1920" fill="${sw ? "#14161c" : "#3a3d48"}"/><path d="M0,1600 L1080,1600" stroke="#f4f4f0" stroke-width="10"/>`;
  s += whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "smile", brow: 0.4 } }, C.bk, 270, 1980, 1.25) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.cr, 810, 1980, 1.25) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("OR", l - 4, 1700, YEL); }

// ---------- 10 · a tarja sai: CHARLIE → Charlie Miller pisca → volta ao quadro 0 ----------
function shReveal(l, len) { const kE = len - 28, kC = q(T.charlie) - S.rev;
  if (l >= kE) return shHook(l - kE, 28, { end: true });
  if (l < kC + 30) { const rev = BZ.out(clamp((l - kC) / 8)), c = camBlock(l, kC + 30, [{ s0: 1.0, s1: 1.12 }], 540, 1000);
    return c.open + bg("bgV", "#2a1a3a", "#06040a") + glow(540, 1000, 500, 400, 0.3 + 0.3 * rev, "#ffe0a0", "v") + boot(470, 1150, 2.6, -18, rev) + c.close; }
  const k = l - kC - 30, c = camBlock(k, kE - kC - 30, [{ s0: 1.0, s1: 1.22, x0: -40, x1: 40 }], 540, 1000);
  let s = `<rect width="540" height="1920" fill="#2a1a3a"/><rect x="540" width="540" height="1920" fill="#1f3f9a"/>` + glow(280, 1150, 300, 260, 0.3 + 0.2 * Math.sin(k * 0.3), "#ffe0a0", "rv") + boot(280, 1150 + 14 * Math.sin(k * 0.2), 1.2, -18 + 6 * Math.sin(k * 0.15), 1);
  s += face(C.cm, { mouth: "smile", brow: 0.3, eyes: (k % 30) > 22 && (k % 30) < 27 ? "closed" : undefined, look: [6 * Math.sin(k * 0.1), 0] }, l, { s: 1.7, hy: 900 + 10 * Math.sin(k * 0.25), cx: 810, rot: 4 * Math.sin(k * 0.12) }) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + board("CHARLIE MILLER · RANGERS", k - 2, 1700, YEL); }

const S = { loc: q(SEG[1][0]) - 2, box: q(SEG[2][0]) - 2, name: q(SEG[3][0]) - 2, sco: q(SEG[4][0]) - 2, half: q(SEG[5][0]) - 2, look: q(SEG[6][0]) - 2, shot: q(SEG[7][0]) - 2, star: q(SEG[8][0]) - 2, duel: q(SEG[9][0]) - 2, rev: q(SEG[10][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("WHOSE BOOTS?", 1, { size: 130, y: 330, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.loc) { sc = shHook(f, S.loc); tx = title(); }
  else if (f < S.box) sc = shLocker(f - S.loc, S.box - S.loc);
  else if (f < S.name) sc = shBoxes(f - S.box, S.name - S.box);
  else if (f < S.sco) sc = shName(f - S.name, S.sco - S.name);
  else if (f < S.half) sc = shScore(f - S.sco, S.half - S.sco);
  else if (f < S.look) sc = shHalf(f - S.half, S.look - S.half);
  else if (f < S.shot) sc = shLook(f - S.look, S.shot - S.look);
  else if (f < S.star) sc = shShot(f - S.shot, S.star - S.shot);
  else if (f < S.duel) sc = shStar(f - S.star, S.duel - S.star);
  else if (f < S.rev) sc = shDuel(f - S.duel, S.rev - S.duel);
  else sc = shReveal(f - S.rev, N - S.rev);
  if (f >= S.loc && f < S.rev) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.rev) { const l = f - S.rev, kE = N - S.rev - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[10].toUpperCase(), 2, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
