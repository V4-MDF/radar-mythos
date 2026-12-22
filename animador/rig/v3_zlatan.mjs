// Football Mythos · #116 "Why Did Zlatan Say No to Arsène Wenger?" — LEVE (~23,5 s, loop) · historia-engracada-real
// Zlatan jovem no Malmö recusou um teste no Arsenal ("Zlatan doesn't do auditions", como ele conta) e foi para o Ajax. Sem escudos; Messi só em silhueta. v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Why did Zlatan say no to Arsène Wenger?", "A young Zlatan, still at Malmö. The phone rings.", "It's Wenger. Arsenal want a closer look.", "The idea: come to London, train with us, show us.", "Arsenal never got him. Ajax did.", "But why?", "Zlatan or Messi: who'd you sign without a trial?", "His answer, as Zlatan tells it:", "\"Zlatan doesn't do auditions.\""];
export const PLAN = [[0.08, 3.13], [3.38, 6.44], [6.69, 8.91], [9.16, 11.96], [12.21, 14.23], [14.48, 14.98], [15.23, 17.93], [18.18, 19.78], [20.48, 22.46]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).zlatan, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).zlatan; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.0 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[8][0]), silence: [q(SEG[7][1]) + 2, q(SEG[8][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 8, q(QB) + 8]];
export let DOODLE = 0;
const C = castL1Plain("p116_zlatan");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 5, 2, 3, 4, 1, 0, 4, 99];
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

const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
// fone antigo (telefone de disco), com fio
const handset = (x, y, s, r) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)}) scale(${f2(s)})"><path d="M-40,-150 Q-70,-150 -70,-110 L-60,-70 Q-55,-50 -30,-55 L-15,-60 Q0,0 -15,60 L-30,55 Q-55,50 -60,70 L-70,110 Q-70,150 -40,150 Q20,150 40,60 Q60,0 40,-60 Q20,-150 -40,-150Z" fill="#14161c" stroke="#3a3d44" stroke-width="6"/></g>`;
const rotary = (x, y, s, l) => { const ring = l >= 0 && (l % 16) < 8, sh = ring ? 4 * Math.sin(l * 2.2 / 2) : 0;
  return `<g transform="translate(${f2(x + sh)} ${y}) scale(${s})"><path d="M-170,60 Q-180,-70 -100,-90 L100,-90 Q180,-70 170,60 Z" fill="#c81e2a" stroke="#5a0a10" stroke-width="10"/><circle cy="10" r="80" fill="#f4e8c8" stroke="#5a0a10" stroke-width="8"/>` +
    Array.from({ length: 10 }, (_, i) => `<circle cx="${f2(Math.cos(i * 0.55 - 2.6) * 55)}" cy="${f2(10 + Math.sin(i * 0.55 - 2.6) * 55)}" r="11" fill="#5a0a10"/>`).join("") + `<rect x="-200" y="-150" width="400" height="60" rx="30" fill="#14161c"/>` +
    (ring ? `<path d="M-230,-120 q-30,-30 0,-60 M230,-120 q30,-30 0,-60 M-260,-110 q-50,-50 0,-100 M260,-110 q50,-50 0,-100" stroke="${YEL}" stroke-width="10" fill="none" stroke-linecap="round"/>` : "") + `</g>`; };
const snow = (l, n = 40) => Array.from({ length: n }, (_, i) => { const R = rng(400 + i), x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = (R() * 1920 + l * (3 + 3 * R())) % 1920; return `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(3 + 6 * R())}" fill="#fff" fill-opacity="${f2(0.5 + 0.4 * R())}"/>`; }).join("");

// ---------- 0 · gancho = capa: Zlatan jovem de frente com o fone; telefone toca → atende → sobrancelha → close ----------
function shHook(l, len, o = {}) { const end = !!o.end, pick = end ? 1 : l >= 12 ? 1 : 0, brow = end ? 1 : l >= 24 ? 1 : 0.5, close = !end && l >= 36;
  const c = close ? camBlock(l - 36, len - 36, [{ s0: 1.3, s1: 1.38 }], 520, 900) : camBlock(l, end ? len : 36, [{ s0: 1.0, s1: 1.05 }], 540, 1050);
  let s = bg("bgH", "#1a3a8a", "#030818") + glow(540, 900, 520, 520, 0.4, "#8ab8ff", "h");
  s += face(C.zl, { mouth: end ? "grin" : "press", brow, look: [6, 0] }, l, { s: 3.0, hy: 760, armL: [6, -100], armR: [6, -100] });
  if (!pick) s += rotary(780, 1560, 1.1, l);
  else s += handset(300, 950, 1.5, -18);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · Malmö: treino na neve driblando dois → o telefone toca ----------
function shMalmo(l, len) { const kc = Math.round(len * 0.6);
  if (l < kc) { const x = 540 + 140 * Math.sin(l * 0.15), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.06, x0: -30, x1: 30 }], 540, 1400);
    let s = bg("bgM", "#8ab0d8", "#2a4a7a") + `<rect y="1100" width="1080" height="820" fill="#e8eef4"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1140 + i * 160}" width="1080" height="60" fill="#d8e2ec"/>`).join("");
    s += whoV("front", runFront(l * 0.45, { face: { mouth: "grin", brow: 0.6 } }), C.zl, x, 1880, 1.15) + ball(x + 50, 1860, 30);
    s += whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "o", brow: 0.8 } }, C.zlA, x - 300, 1840, 1.0).replace(/#f4f4f0/g, "#c81e2a") + snow(l);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("MALMÖ", l - 3, 1720, "#9adfff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
  return c.open + bg("bgM2", "#6a4a2a", "#140a04") + `<rect y="1500" width="1080" height="420" fill="#5a3418"/>` + rotary(540, 1300, 1.8, k) + c.close + SHADE(720, 0.4); }

// ---------- 2 · Wenger no escritório ao telefone ----------
function office(id) { return bg(id, "#a8742e", "#2a1404") + `<rect x="80" y="300" width="380" height="500" fill="#c8dbe8" stroke="#3a2412" stroke-width="16"/><line x1="270" y1="300" x2="270" y2="800" stroke="#3a2412" stroke-width="10"/><line x1="80" y1="550" x2="460" y2="550" stroke="#3a2412" stroke-width="10"/><rect y="1600" width="1080" height="320" fill="#4a2a12"/><rect x="560" y="1500" width="520" height="40" fill="#6a4020"/>`; }
function shWenger(l, len) { const kc = Math.round(len * 0.55), cl = l >= kc, k = cl ? l - kc : l, c = camBlock(k, cl ? len - kc : kc, [{ s0: cl ? 1.0 : 1.0, s1: cl ? 1.08 : 1.06 }], 540, cl ? 1000 : 1300);
  let s = office("bgW");
  if (!cl) s += whoV("front", { armL: [6, -100], armR: [60, 120], face: { mouth: "press", brow: 0.6, look: [-8, 0] } }, C.wen, 640, 1900, 1.25) + handset(560, 620, 0.9, -15);
  else s += face(C.wen, { mouth: "grin", brow: 0.5, look: [-6, 0] }, l, { s: 2.9, hy: 760, armR: [60, 120] }) + handset(320, 930, 1.45, -18);
  return c.open + s + c.close + SHADE(720, 0.4) + tag(cl ? "ARSENAL CALLING" : "WENGER", k - 2, 1720, "#ffd08a"); }

// ---------- 3 · a ideia: venha a Londres, treine, mostre (mapa Malmö → Londres) ----------
function shMap(l, len) { const kc = Math.round(len * 0.55);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.12, x0: 30, x1: -30 }], 540, 1000), u = BZ.io(clamp(l / kc));
    let s = bg("bgP", "#2a6ab0", "#06183a") + `<path d="M620,520 L700,480 L760,560 L720,700 L760,860 L680,960 L640,900 L600,760 L560,640 Z" fill="#3a8a4a" stroke="#1a4a2a" stroke-width="8"/><path d="M240,900 L340,860 L380,960 L360,1140 L280,1180 L220,1080 Z" fill="#3a8a4a" stroke="#1a4a2a" stroke-width="8"/>`;
    s += `<circle cx="660" cy="900" r="${f2(18 + 6 * Math.sin(l * 0.4))}" fill="${YEL}"/><text x="690" y="900" font-family="Barlow Condensed" font-weight="800" font-size="56" fill="#f4f4f0">MALMÖ</text><circle cx="330" cy="1110" r="18" fill="${RED}"/><text x="200" y="1190" font-family="Barlow Condensed" font-weight="800" font-size="56" fill="#f4f4f0">LONDON</text>`;
    s += `<path d="M660,900 Q520,940 ${f2(lerp(660, 330, u))},${f2(lerp(900, 1110, u))}" stroke="${YEL}" stroke-width="12" fill="none" stroke-dasharray="26 16"/>`;
    return c.open + s + c.close + SHADE(720, 0.4) + tag("COME TO LONDON", l - 3, 1720, YEL); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
  return c.open + office("bgP2") + whoV("front", { armL: [120, -10], armR: [120, -10], handL: "open", handR: "open", face: { mouth: "grin", brow: 0.5 } }, C.wen, 540, 1900, 1.3) + c.close + SHADE(720, 0.4) + tag("A TRIAL", k - 2, 1720, "#ffd08a"); }

// ---------- 4 · nunca Arsenal: Zlatan de branco comemora → Wenger boquiaberto com o fone no ar ----------
function shAjax(l, len) { const kc = Math.round(len * 0.55);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
    let s = bg("bgA", "#1a3a6a", "#030814") + crowd(-20, 600, 1120, 560, ["#c81e2a", "#f4f4f0", "#14161c", "#c8102e"], 50, FR, 0.8, 10, 24) + `<rect y="1200" width="1080" height="720" fill="#2a8a3a"/>`;
    s += whoV("front", { armL: [150, -20], armR: [150, -20], face: { mouth: "shout", eyes: "happy", brow: 0.8 } }, C.zlA, 540, 1900, 1.3);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("AJAX", l - 3, 1720, "#ff8a8a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  return c.open + office("bgA2") + face(C.wen, { mouth: "o", brow: 1.0, look: [0, 0] }, l, { s: 2.9, hy: 760, armR: [150, -20] }) + handset(860, 520 - 10 * Math.sin(k * 0.3), 1.2, 20) + c.close + SHADE(720, 0.4) + tag("NEVER ARSENAL", k - 2, 1720, "#ff8a8a"); }

// ---------- 5 · "Mas por quê?": punch no rosto do Zlatan ----------
function shWhy(l, len) { const c = camBlock(l, len, [{ s0: 1.35, s1: 1.5 }], 540, 850);
  return c.open + bg("bgY", "#f2c40c", "#7a5a04") + face(C.zl, { mouth: "press", brow: 1.0, look: [0, 0] }, l, { s: 3.0, hy: 760 }) + c.close + SHADE(700, 0.4); }

// ---------- 6 · duelo: Zlatan × silhueta do Messi ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, k = sw ? l - kc : l, c = camBlock(k, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.05 }], sw ? 270 : 540, sw ? 1150 : 1100);
  let s = `<rect width="540" height="1920" fill="#2a8ac8"/><rect x="540" width="540" height="1920" fill="#14161c"/>` + glow(270, 1000, 320, 520, 0.4, "#bfe8ff", "l") + glow(810, 1000, 320, 520, 0.3, "#9adfff", "r");
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.8, look: [10, 0] } }, C.zl, 270, 1900, 1.15);
  s += `<filter id="blk"><feColorMatrix type="matrix" values="0 0 0 0 0.04 0 0 0 0 0.05 0 0 0 0 0.08 0 0 0 1 0"/></filter><g filter="url(#blk)">` + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press" } }, C.messi, 810, 1900, 1.05) + `</g><text x="810" y="900" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="#9adfff" fill-opacity="0.7">?</text>`;
  s += `<rect x="532" width="16" height="1920" fill="#f4f4f0"/><circle cx="540" cy="1260" r="86" fill="#14161c" stroke="#f4f4f0" stroke-width="8"/><text x="540" y="1290" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="84" text-anchor="middle" fill="${YEL}">VS</text>`;
  return c.open + s + c.close + SHADE(720, 0.45) + tag("ZLATAN OR MESSI?", l - 6, 1730, YEL); }

// ---------- 7–8 · a resposta: Zlatan ao telefone → braços cruzados, desliga (freeze) → loop ----------
function shAnswer(l, len, kA) {
  if (l < kA) { const c = camBlock(l, kA, [{ s0: 1.0, s1: 1.15 }], 540, 950);
    return c.open + bg("bgN", "#1a3a8a", "#030818") + face(C.zl, { mouth: l % 20 < 10 ? "press" : "grin", brow: 0.9, look: [8, 0] }, l, { s: 3.0, hy: 760, rot: 5 * Math.sin(l * 0.25) }) + handset(300, 950, 1.5, -18) + c.close + SHADE(700, 0.4); }
  const k = l - kA, c = camBlock(k, len - kA, [{ s0: 1.25, s1: 1.25 }], 540, 1150);
  let s = bg("bgN2", "#c81e2a", "#2a0408") + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "grin", brow: 0.9, look: [0, 0] }, headRot: 4 * Math.sin(k * 0.2) }, C.zl, 540, 1900, 1.3) + rotary(840, 1640, 0.9, -99) + `<path d="M760,1560 l60,-40" stroke="#14161c" stroke-width="10"/>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("NO AUDITIONS", k - 4, 1730, YEL); }

const S = SEG.map(([a]) => q(a) - 2);
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const i = S.findIndex((s, j) => f >= s && (j === S.length - 1 || f < S[j + 1])), l = f - S[i], len = (i < S.length - 1 ? S[i + 1] : N) - S[i];
  if (f < S[1]) { sc = shHook(f, S[1]); tx = textStatic("ZLATAN", 99, { size: 130, y: 300, maxW: 900 }) + textStatic("SAID NO?", 1, { size: 130, y: 300 + 124, maxW: 900 }).replace(/#b8f135/gi, YEL); }
  else if (i === 1) sc = shMalmo(l, len);
  else if (i === 2) sc = shWenger(l, len);
  else if (i === 3) sc = shMap(l, len);
  else if (i === 4) sc = shAjax(l, len);
  else if (i === 5) sc = shWhy(l, len);
  else if (i === 6) sc = shDuel(l, len);
  else if (i === 7) sc = shAnswer(l, S[8] - S[7], S[8] - S[7]);
  else { const kE = q(QB) + 10 - S[8]; sc = l < kE ? shAnswer(l + (S[8] - S[7]), N - S[7], S[8] - S[7]) : shHook(l - kE, len - kE, { end: true }); }
  if (f >= S[1] && f < S[8]) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S[8]) tx += text("“ZLATAN DOESN'T DO AUDITIONS.”", 3, f - S[8], { size: 96, y: 330, maxW: 900, style: "blur", stagger: 1 });
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.1"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
