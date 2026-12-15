// Football Mythos · #84 "Ronaldo Invited Evra to Lunch. Big Mistake." — LEVE (história engraçada real, ~26,6 s, loop)
// Relato público do Patrice Evra (2018): no almoço na casa do Ronaldo só havia salada, frango sem molho e água (sem suco);
// depois, bola ("two touch"), piscina, jacuzzi e sauna; a pergunta do Evra entra em paráfrase; única citação literal: "He's a machine."
// Sem lugar nem data na narração. Sem escudo: Ronaldo de vermelho liso com o 7. Regras de abertura do brief 14/12 (rosto grande, muda a cada 0,5 s).
// v1 (15/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, flashRect, f2, who, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Ronaldo invited Evra to lunch. Big mistake.", "Patrice Evra, his old teammate, said yes once. He was really tired.", "On the table: salad, plain chicken and water. No juice.",
  "Evra waits for the real food. It never comes.", "Then Ronaldo stands up with a ball. Two-touch. Then the pool. Then the jacuzzi. Then the sauna.",
  "Evra finally asks: are we here for lunch, or because we have a game tomorrow?", "His verdict: \"He's a machine.\" Would you say yes, or run?"];
export const PLAN = [[0.08, 3.28], [3.54, 7.26], [7.52, 10.96], [11.22, 13.47], [13.73, 18.51], [19.27, 23.01], [23.27, 25.99]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).evra, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).evra; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 15/12)
const T_YES = 5.4, T_SALAD = 8.36, T_CHICK = 9.3, T_WATER = 9.93, T_JUICE = 10.55, T_TWO = 15.66, T_POOL = 16.56, T_JAC = 17.22, T_SAUNA = 17.99, T_MACH = 24.06;
export const FRZ = 18;
const kFRZ = q(SEG[4][1]) + 2;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: kFRZ, silence: [q(SEG[4][1]) + 2, q(SEG[5][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[kFRZ, kFRZ + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p84_evra");
const lerp = (a, b, u) => a + (b - a) * u;
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8400 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

const HL = [99, 10, 8, 6, 14, 8, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 76, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;
const tag = (t, l, y = 700, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// rosto de perto (k = S/3.6): boca em (cx, hy + 210k), olhos em (cx ± 82k, hy + 80k)
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }), mouth: [cx, hy + 210 * k], eyeL: [cx - 82 * k, hy + 80 * k], eyeR: [cx + 82 * k, hy + 80 * k], top: hy - 230 * k, k }; }
const warm = (id = "wb", c1 = "#7a3a1a", c2 = "#1a0a06") => `<radialGradient id="${id}" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
// o prato do Ronaldo: salada + filé de frango sem molho
function plate(cx, cy, s) { return `<g transform="translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})"><ellipse cy="18" rx="300" ry="92" fill="#000" fill-opacity="0.25"/><ellipse rx="290" ry="96" fill="#f4f2ea" stroke="#c8c4b6" stroke-width="6"/><ellipse rx="210" ry="66" fill="none" stroke="#dcd8ca" stroke-width="4"/>` +
  [[-120, -10, 70, 34, "#4a9a3a"], [-70, -30, 60, 30, "#6ab84a"], [-150, -40, 50, 26, "#3a8a2e"], [-90, 10, 56, 24, "#7ac85a"]].map(([x, y, rx, ry, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="#2a5a1e" stroke-width="4"/>`).join("") +
  `<circle cx="-40" cy="-20" r="16" fill="#e0402a"/><path d="M40,-30 Q120,-70 190,-20 Q200,30 120,32 Q50,36 40,-30 Z" fill="#f0d8a8" stroke="#a88a58" stroke-width="5"/><path d="M80,-20 l70,30 M70,0 l60,26" stroke="#d8b888" stroke-width="4"/></g>`; }

// ---------- 0 · gancho = capa: Ronaldo estende o prato (0 s) → sorriso (0,5 s) → piscadela (1 s) → push-in (1,5 s) → corte para o Evra assustado (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end, cut = end ? 9999 : 48;
  if (l >= cut) { const k = l - cut, c = camBlock(k, len - cut, [{ s0: 1.08, s1: 1.16 }], 540, 1100);
    const F = face(C.ev, { mouth: "o", brow: 1.0, look: [6, 0] }, l, { s: 4.0, hy: 860 + 8 * Math.sin(l * 0.3) });
    return c.open + warm("wbE", "#3a2a6a", "#0a0618") + dust(l, 1920, 16) + F.svg + c.close + SHADE(700, 0.45); }
  const push = end ? 1.08 - 0.06 * clamp(l / len) : 1.02 + 0.02 * clamp(l / 36) + 0.05 * BZ.io(clamp((l - 36) / 10));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 8 * Math.sin(l * 0.15), x1: 8 * Math.sin(l * 0.15) }], 540, 1150);
  const smile = end || l >= 12, wink = !end && l >= 24 && l < 34;
  const F = face(C.cr, { mouth: smile ? "grin" : "smile", eyes: wink ? "happy" : undefined, brow: smile ? 0.8 : 0.3 }, l, { s: 4.0, hy: 820 + 8 * Math.sin(l * 0.2), rot: wink ? 4 : 0 });
  const adv = end ? 1 : BZ.out(clamp(l / 12));
  return c.open + warm() + dust(l, 1920, 16) + F.svg + plate(560, lerp(1700, 1560, adv) + 6 * Math.sin(l * 0.25), lerp(0.85, 1.25, adv)) + c.close + SHADE(700, 0.45); }

// ---------- 1 · Evra toca a campainha, cansado; Ronaldo abre a porta ----------
function shDoor(l, len, kY) { const c = cam2(l, len, kY, { s0: 1.0, s1: 1.06, x0: -30, x1: 0 }, { s0: 1.3, s1: 1.38, x0: -80, x1: -55 }, 560, 1300);
  let s = `<rect width="1080" height="1920" fill="#c4ae8a"/><rect width="1080" height="1920" fill="#5a3a22" fill-opacity="0.32"/>` + Array.from({ length: 12 }, (_, i) => `<rect x="0" y="${i * 160}" width="1080" height="4" fill="#a8987a" opacity="0.5"/>`).join("");
  const open = BZ.out(clamp((l - kY + 6) / 10));
  s += `<rect y="1620" width="1080" height="300" fill="#5a4a3a"/>`;
  s += `<rect x="560" y="560" width="440" height="1060" fill="#1a1206"/><rect x="560" y="560" width="440" height="1060" fill="#fff4cc" fill-opacity="${f2(0.5 * open)}"/>`;
  if (open > 0) s += whoV("front", { armL: [20, 10], armR: [70, 60], handR: "open", headRot: -6, face: { mouth: "grin", brow: 0.7 } }, C.cr, 800, 2950, 1.9);
  s += `<path d="M560,560 L${f2(560 + 440 * (1 - open))},${f2(560 + 40 * open)} L${f2(560 + 440 * (1 - open))},${f2(1620 - 40 * open)} L560,1620 Z" fill="#6a3a1a" stroke="#3a1a08" stroke-width="8"/>`;
  s += `<rect x="520" y="1000" width="26" height="40" rx="6" fill="#c8ccd4"/><circle cx="533" cy="1020" r="7" fill="#e0402a"/>`;
  const ring = l < kY && (l % 16) < 6; if (ring) s += `<path d="M500,990 q-24,30 0,60 M486,976 q-40,44 0,88" stroke="#fff" stroke-width="6" fill="none" stroke-opacity="0.8"/>`;
  s += whoV("front", { armL: [20, 10], armR: [l < kY ? 80 : 30, l < kY ? 40 : 10], handR: "open", headRot: 4 + 3 * Math.sin(l * 0.12), face: { mouth: "sad", eyes: l % 50 < 6 ? "closed" : "happy", brow: -0.6 } }, C.ev, 290, 2950 + 10 * Math.sin(l * 0.1), 1.9);
  return c.open + s + c.close + SHADE(780, 0.45) + (l >= 8 ? tag("EVRA SAID YES", l - 8, 700) : ""); }

// ---------- 2 · a mesa: salada · frango sem molho · água · sem suco (cortes de ~1,3 s) ----------
function item(kind, l) { let g = "";
  if (kind === "salad") g = `<ellipse cx="540" cy="1250" rx="360" ry="130" fill="#e8e4d8"/>` + plate(540, 1220, 1.4).replace(/<path d="M40,-30[^]*?<\/g>$/, "</g>");
  if (kind === "chicken") g = `<g transform="translate(540 1220) scale(2.2)"><ellipse rx="200" ry="70" fill="#f4f2ea" stroke="#c8c4b6" stroke-width="5"/><path d="M-110,-20 Q0,-90 120,-30 Q140,30 20,36 Q-110,40 -110,-20 Z" fill="#f0d8a8" stroke="#a88a58" stroke-width="5"/><path d="M-50,-30 l90,40 M-60,-6 l80,34" stroke="#d8b888" stroke-width="4"/></g>`;
  if (kind === "water") g = `<g transform="translate(540 1150) scale(1.8)"><path d="M-90,-220 L90,-220 L70,200 L-70,200 Z" fill="#cfe8ff" fill-opacity="0.35" stroke="#e8f4ff" stroke-width="8"/><path d="M-82,-120 L82,-120 L70,200 L-70,200 Z" fill="#7ac0f0" fill-opacity="0.55"/><path d="M-60,-100 l0,260" stroke="#fff" stroke-width="10" stroke-opacity="0.4"/></g>`;
  if (kind === "juice") g = `<g transform="translate(540 1150) scale(1.6)"><rect x="-110" y="-200" width="220" height="380" rx="10" fill="#ff9a1a"/><path d="M-110,-200 L0,-280 L110,-200 Z" fill="#ffb84a"/><circle cy="0" r="60" fill="#ffd24a"/></g><path d="M240,860 L840,1460 M840,860 L240,1460" stroke="#e0261c" stroke-width="44" stroke-linecap="round"/>`;
  return g; }
function shTable(l, len, ks) { const which = l < ks[1] - 3 ? 0 : l < ks[2] - 3 ? 1 : l < ks[3] - 3 ? 2 : 3, k0 = [0, ks[1] - 3, ks[2] - 3, ks[3] - 3][which], k = l - k0;
  const c = camBlock(k, 56, [{ s0: 1.2, s1: 1.02 }], 540, 1200);
  let s = warm("wbT", "#6a4a2a", "#1a0e06") + `<rect y="1300" width="1080" height="620" fill="#7a4a2a"/><rect y="1300" width="1080" height="14" fill="#9a6a3a"/>`;
  s += item(["salad", "chicken", "water", "juice"][which], l);
  const labs = ["SALAD", "SALAD · CHICKEN", "SALAD · CHICKEN · WATER", "NO JUICE"];
  return c.open + s + dust(l, 1920, 10) + c.close + SHADE(780, 0.45) + tag(labs[which], k + 4, 700, which === 3 ? "#ff6a5a" : "#f4f4f0"); }

// ---------- 3 · Evra espera a comida de verdade: olha para a porta da cozinha; relógio andando ----------
function clock(x, y, r, l) { const a = (l * 10 * Math.PI) / 180; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9e2d0" stroke="#2a2418" stroke-width="8"/><path d="M${x},${y} L${f2(x + Math.sin(a / 12) * r * 0.5)},${f2(y - Math.cos(a / 12) * r * 0.5)}" stroke="#2a2418" stroke-width="10" stroke-linecap="round"/><path d="M${x},${y} L${f2(x + Math.sin(a) * r * 0.78)},${f2(y - Math.cos(a) * r * 0.78)}" stroke="#c0281c" stroke-width="5"/><circle cx="${x}" cy="${y}" r="9" fill="#2a2418"/>`; }
function shWait(l, len) { const c = cam2(l, len, 28, { s0: 1.0, s1: 1.05 }, { s0: 1.15, s1: 1.22, x0: -60, x1: -60 }, 540, 1150);
  let s = warm("wbW", "#4a3a6a", "#0e0a1e") + `<rect x="760" y="520" width="300" height="900" fill="#2a1a10"/><rect x="780" y="540" width="260" height="880" fill="#5a3a22"/><text x="910" y="500" font-family="Barlow Condensed" font-weight="800" font-size="40" text-anchor="middle" fill="#f4f4f0" fill-opacity="0.6">KITCHEN</text>` + clock(220, 700, 110, l);
  const F = face(C.ev, { mouth: "press", brow: -0.3 + 0.5 * Math.sin(l * 0.2), look: [14, 0] }, l, { s: 3.2, hy: 940, cx: 470, rot: 4 * Math.sin(l * 0.09) }); s += F.svg;
  const dots = ".".repeat(1 + (Math.floor(l / 8) % 3));
  return c.open + s + c.close + SHADE(780, 0.45) + `<text x="540" y="1700" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#f4f4f0" fill-opacity="0.85">${dots}</text>`; }

// ---------- 4 · bola (two-touch) → piscina → jacuzzi → sauna; Evra cada vez mais acabado ----------
function shCircuit(l, len, ks) { const which = l < ks[1] - 4 ? 0 : l < ks[2] - 4 ? 1 : l < ks[3] - 4 ? 2 : 3, k = l - [0, ks[1] - 4, ks[2] - 4, ks[3] - 4][which];
  const c = camBlock(k, 30, [{ s0: 1.12, s1: 1.02 }], 540, 1200); let s = "";
  const tired = [0.2, 0.45, 0.7, 0.95][which];
  if (which === 0) { s += warm("wb0", "#5a3a2a", "#120a06") + `<rect y="1500" width="1080" height="420" fill="#4a2e1e"/>`;
    const b = Math.abs(Math.sin(l * 0.35)); s += whoV("front", { armL: [30, 10], armR: [30, 10], headRot: -8, face: { mouth: "grin", brow: 0.6, look: [0, 10] } }, C.cr, 680, 3000, 2.0) + bola(650, 1100 - 220 * b, 56, { ang: l * 18, ground: 1700 });
    s += whoV("front", { armL: [12, 10], armR: [12, 10], headRot: 8, face: { mouth: "sad", eyes: "happy", brow: -0.5 } }, C.ev, 230, 3060, 1.9); }
  if (which === 1) { s += `<rect width="1080" height="1920" fill="#8ec2da"/><rect y="900" width="1080" height="1020" fill="#2a9ad8"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M0,${960 + i * 120 + 10 * Math.sin(l * 0.3 + i)} Q270,${930 + i * 120} 540,${960 + i * 120} T1080,${960 + i * 120}" stroke="#8ad4f8" stroke-width="8" fill="none" opacity="0.6"/>`).join("");
    const u = clamp(k / 18); s += `<g transform="translate(${f2(lerp(900, 420, u))} ${f2(lerp(760, 980, u))}) rotate(${f2(lerp(60, 100, u))})">` + whoV("side", PZ({ ...REST, upN: -170, foreN: 0, upF: -170, foreF: 0, footN: [X0 - 20, 1536], footF: [X0 + 20, 1536], face: { mouth: "grin" } }), C.cr, 0, 300, 0.6) + `</g>`;
    if (k > 16) for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI, r = (k - 16) * 14; s += `<circle cx="${f2(420 + Math.cos(a) * r)}" cy="${f2(960 - Math.sin(a) * r * 0.8)}" r="16" fill="#e8f8ff" opacity="${f2(Math.max(0, 1 - (k - 16) / 14))}"/>`; }
    const F = face(C.ev, { mouth: "sad", eyes: "happy", brow: -0.7 }, l, { s: 1.8, hy: 1300, cx: 860 }); s += F.svg + `<rect x="640" y="1500" width="440" height="420" fill="#2a9ad8"/>`; }
  if (which === 2) { s += `<rect width="1080" height="1920" fill="#3a2a4a"/><ellipse cx="540" cy="1300" rx="520" ry="260" fill="#c8ccd4"/><ellipse cx="540" cy="1280" rx="470" ry="220" fill="#4ab8e8"/>`;
    const A = face(C.cr, { mouth: "grin", brow: 0.5 }, l, { s: 1.9, hy: 900, cx: 330 }), B = face(C.ev, { mouth: "sad", eyes: "happy", brow: -0.8 }, l, { s: 1.9, hy: 920, cx: 760 });
    s += A.svg + B.svg + `<path d="M40,1290 Q540,1180 1040,1290 L1040,1560 L40,1560 Z" fill="#4ab8e8"/><path d="M20,1520 Q540,1620 1060,1520 L1060,1920 L20,1920 Z" fill="#c8ccd4"/><path d="M20,1520 Q540,1620 1060,1520" stroke="#e8ecf2" stroke-width="12" fill="none"/>`;
    for (let i = 0; i < 26; i++) { const R = rng(8500 + i), x = 120 + R() * 840, p = ((l * (1 + R()) + R() * 40) % 40) / 40; s += `<circle cx="${f2(x)}" cy="${f2(1420 - 220 * p)}" r="${f2(8 + 10 * R())}" fill="#e8f8ff" fill-opacity="${f2(0.8 * (1 - p))}"/>`; } }
  if (which === 3) s += sauna(l, 0.8);
  const steps = ["TWO-TOUCH", "→ POOL", "→ JACUZZI", "→ SAUNA"];
  return c.open + s + c.close + SHADE(780, 0.45) + tag(steps.slice(0, which + 1).join(" ").replace("TWO-TOUCH → POOL → JACUZZI → SAUNA", "POOL → JACUZZI → SAUNA"), k + 4, 700); }
function sauna(l, heat, o = {}) { let s = `<rect width="1080" height="1920" fill="#8a5a2a"/>` + Array.from({ length: 16 }, (_, i) => `<rect x="0" y="${i * 120}" width="1080" height="112" fill="${i % 2 ? "#b07a3a" : "#a06a32"}"/>`).join("");
  const A = face(C.cr, { mouth: "smile", brow: 0.3 }, l, { s: o.s ?? 2.2, hy: o.hy ?? 900, cx: 310 }), B = face(C.ev, { mouth: "sad", eyes: "happy", brow: -0.9 }, l, { s: o.s ?? 2.2, hy: (o.hy ?? 900) + 20 + 6 * Math.sin(l * 0.2), cx: 770, rot: -6 });
  s += A.svg + B.svg;
  // toalha na cabeça do Evra
  s += `<path d="M${f2(770 - 190 * B.k)},${f2(B.top + 60 * B.k)} Q770,${f2(B.top - 160 * B.k)} ${f2(770 + 190 * B.k)},${f2(B.top + 60 * B.k)} L${f2(770 + 160 * B.k)},${f2(B.top + 110 * B.k)} L${f2(770 - 160 * B.k)},${f2(B.top + 110 * B.k)} Z" fill="#f4f4f0" stroke="#c8ccd4" stroke-width="6"/>`;
  // gotas de suor
  for (let i = 0; i < 6; i++) { const p = ((l + i * 7) % 30) / 30, x = 770 + (i - 2.5) * 60 * B.k; s += `<path d="M${f2(x)},${f2(B.top + 160 * B.k + p * 300 * B.k)} q-10,18 0,26 q10,-8 0,-26 Z" fill="#cfe8ff" fill-opacity="${f2(0.9 * (1 - p))}"/>`; }
  s += `<rect y="1500" width="1080" height="420" fill="#6a4020"/>`;
  for (let i = 0; i < 8; i++) { const R = rng(8600 + i), p = ((l * 0.8 + R() * 60) % 60) / 60; s += `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1600 - 900 * p)}" rx="${f2(120 + 80 * p)}" ry="${f2(60 + 40 * p)}" fill="#fff" fill-opacity="${f2(heat * 0.18 * Math.sin(Math.PI * p))}"/>`; }
  return s; }

// ---------- 5 · a pergunta do Evra, derretendo na sauna (freeze no silêncio antes da fala) ----------
function shAsk(l, len, kF) { const frz = l >= kF && l < kF + FRZ, lf = frz ? kF : l >= kF + FRZ ? l - FRZ : l;
  const c = cam2(lf, len - FRZ, 40, { s0: 1.0, s1: 1.06 }, { s0: 1.2, s1: 1.28, x0: -160, x1: -150 }, 540, 1100);
  return c.open + sauna(lf, 1.0, { s: 2.5, hy: 860 }) + c.close + (frz ? `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.1 * (1 - (l - kF) / FRZ))}"/>` : "") + SHADE(780, 0.45) + (l >= kF + 6 ? tag("LUNCH… OR TRAINING?", l - kF - 6, 700, "#b8f135") : ""); }

const HOOK = ["RONALDO'S|LUNCH TRAP", 1];
const S = { door: q(SEG[1][0]) - 2, table: q(SEG[2][0]) - 2, wait: q(SEG[3][0]) - 2, circ: q(SEG[4][0]) - 2, ask: kFRZ, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.door) { sc = shHook(f, S.door); if (f < 48) tx = textStatic(HOOK[0], HOOK[1], { size: 118, y: 430, maxW: 900 }); }
  else if (f < S.table) sc = shDoor(f - S.door, S.table - S.door, q(T_YES) - S.door);
  else if (f < S.wait) sc = shTable(f - S.table, S.wait - S.table, [0, q(T_CHICK) - S.table, q(T_WATER) - S.table, q(T_JUICE) - S.table]);
  else if (f < S.circ) sc = shWait(f - S.wait, S.circ - S.wait);
  else if (f < S.ask) sc = shCircuit(f - S.circ, S.ask - S.circ, [0, q(T_POOL) - S.circ, q(T_JAC) - S.circ, q(T_SAUNA) - S.circ]);
  else if (f < S.end) sc = shAsk(f - S.ask, S.end - S.ask, 0);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao Ronaldo com o prato do quadro 0 (loop)
  if (f < S.end && f >= S.door) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end, km = q(T_MACH) - S.end;
    if (!process.env.FM_NOTEXT && l >= km - 4) tx += `<g opacity="${f2(clamp((l - km + 4) / 6))}"><rect x="200" y="1380" width="680" height="120" rx="18" fill="#0b0d14" fill-opacity="0.85"/><text x="540" y="1462" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="72" text-anchor="middle" fill="#f4f4f0">EVRA: “HE'S A MACHINE”</text></g>`;
    tx += text("SAY YES|OR RUN?", 2, l, { size: 130, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.10"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
