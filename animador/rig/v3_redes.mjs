// Football Mythos · #29 "For decades, football goals had no nets." — LEVE (~28 s, loop) · série "Why football has…"
// Gol anulado do Everton em 1889 (Anfield), John Brodie desenha o "bolso" atrás das traves (patente 1889–90), redes em 1891;
// depois ajudou no túnel sob o Mersey e chamou a rede de sua ideia de maior orgulho. Uniformes genéricos, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["For decades, football goals had no nets.", "So every close shot ended in an argument.", "Liverpool, 1889. Everton think they've scored. The referee says no.", "An engineer, John Brodie, sketches a pocket behind the posts.", "By 1891, the nets are up. He later helped build a tunnel under a river… and called the net his proudest idea.", "Football's best invention: the net… or VAR?"];
export const PLAN = [[0.08, 3.26], [3.61, 6.06], [6.41, 11.2], [11.55, 15.41], [16.26, 23.06], [23.81, 26.33]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).redes, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).redes; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.1 * 24);
const T = { point: 4.8, ref: 8.9, done: 13.6, tunnel: 19.0, proud: 21.2 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[4][0]) - 2, silence: [q(SEG[3][1]) + 4, q(SEG[4][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 18]];
export let DOODLE = 0;
const C = castL1Plain("p29_redes");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", YEL = "#f7d117", SEPIA = "#c88a3a";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 4, 3, 5, 99];
function caption(f) { if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) { const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 72, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 }); }
  return ""; }
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="${LIME}" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }), k, cx, hy }; }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const cool = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd6f0"/><stop offset="1" stop-color="#5a82b8"/></linearGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;


const night = (id, a = "#0b1230", b = "#1c2a5a") => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;


// gol antigo: duas traves e travessão, sem rede (net 0..1 desenha a rede; bulge estufa)
function goal(l, o = {}) { const net = o.net ?? 0, bulge = o.bulge ?? 0; let s = `<rect y="1320" width="1080" height="600" fill="#2e8a2a"/>` + Array.from({ length: 3 }, (_, i) => `<rect y="${1320 + i * 200}" width="1080" height="100" fill="#3a9a32" fill-opacity="0.6"/>`).join("") + `<line x1="0" y1="1340" x2="1080" y2="1340" stroke="#f4f0e0" stroke-width="10"/>`;
  if (net > 0) { let m = ""; const nx = 14, ny = 10;
    for (let i = 0; i <= nx; i++) { const x = 170 + i * (740 / nx); m += `<path d="M${f2(x)},560 Q${f2(x + bulge * 0.2)},${f2(950 - bulge)} ${f2(x)},1340" stroke="#e8e4d4" stroke-width="3" fill="none"/>`; }
    for (let j = 0; j <= ny; j++) { const y = 560 + j * (780 / ny); m += `<path d="M170,${f2(y)} Q540,${f2(y - bulge * Math.sin(Math.PI * j / ny))} 910,${f2(y)}" stroke="#e8e4d4" stroke-width="3" fill="none"/>`; }
    s += `<g opacity="${f2(net)}">${m}</g>`; }
  s += `<rect x="150" y="540" width="40" height="810" fill="#f4f0e0" stroke="#8a8270" stroke-width="5"/><rect x="890" y="540" width="40" height="810" fill="#f4f0e0" stroke="#8a8270" stroke-width="5"/><rect x="150" y="520" width="780" height="40" fill="#f4f0e0" stroke="#8a8270" stroke-width="5"/>`;
  return s; }
const ball = (x, y, r = 40) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#a8643a" stroke="#4a2a14" stroke-width="6"/><path d="M${f2(x - r)},${f2(y)} Q${f2(x)},${f2(y - r * 0.4)} ${f2(x + r)},${f2(y)} M${f2(x)},${f2(y - r)} Q${f2(x + r * 0.3)},${f2(y)} ${f2(x)},${f2(y + r)}" stroke="#4a2a14" stroke-width="4" fill="none"/>`;
const sepia = `<rect width="1080" height="1920" fill="#e88a1a" fill-opacity="0.12"/>`;

// ---------- 0 · gancho = capa: gol sem rede, a bola parada sobre a linha (treme) → close na bola e na trave ----------
function shHook(l, len, o = {}) { const end = !!o.end, tail = end ? clamp((l - (len - 16)) / 12) : 0;
  if (!end && l >= 44) { const c = camBlock(l - 44, len - 44, [{ s0: 1.9, s1: 2.05 }], 860, 1180); return c.open + night("bgHz", "#0a2a4a", "#1a6a8a") + goal(l) + ball(860 + 4 * Math.sin(l * 0.9), 1180 + 3 * Math.cos(l * 0.7), 58) + sepia + c.close + SHADE(700, 0.4); }
  const push = end ? 1.04 + 0.04 * clamp(l / (len - 16)) - 0.08 * BZ.io(tail) : 1.0 + 0.09 * clamp(l / 44);
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.13), x1: 4 * Math.sin(l * 0.13) }], 540, 1100);
  return c.open + night("bgH", "#0a2a4a", "#1a6a8a") + goal(l) + ball(870 + 7 * Math.sin(l * 0.9), 1180 + 5 * Math.cos(l * 0.7), 58) + `<path d="M880,1230 L880,1340" stroke="${YEL}" stroke-width="6" stroke-dasharray="14 10"/>` + sepia + dust(l, 10, "#f0e0c0") + c.close + SHADE(700, 0.4); }

// ---------- 1 · cada chute perto da trave virava briga: a bola passa e some → jogadores apontando, o árbitro dá de ombros ----------
function shArgue(l, len, kP) {
  if (l < kP) { const c = camBlock(l, kP, [{ s0: 1.0, s1: 1.12 }], 700, 1100), u = clamp(l / (kP - 6));
    return c.open + night("bgA", "#0a2a4a", "#1a6a8a") + goal(l) + ball(lerp(560, 1100, u), lerp(1500, 900, u) - 200 * Math.sin(Math.PI * u), lerp(46, 28, u)) + sepia + c.close + SHADE(700, 0.4) + tag("GOAL? NO GOAL?", l - 3, 1720, LIME); }
  const k = l - kP, c = camBlock(k, len - kP, [{ s0: 1.02, s1: 1.1 }], 540, 1150), sh = Math.sin(k * 0.5);
  let s = night("bgA2", "#6a3a10", "#a8642a") + `<rect y="1450" width="1080" height="470" fill="#2e8a2a"/>`;
  s += whoV("front", { armL: [150, -10], armR: [12, -20], handL: "open", face: { mouth: "shout", brow: 0.9, look: [10, -4] } }, C.atk, 250, 1940, 1.3);
  s += whoV("front", { armL: [40 + 8 * sh, -110], armR: [40 - 8 * sh, -110], handL: "open", handR: "open", face: { mouth: "press", brow: 0.3, look: [0, -6] } }, C.ref, 540, 1900, 1.2);
  s += whoV("front", { armL: [12, -20], armR: [150, -10], handR: "open", face: { mouth: "shout", brow: -0.5, look: [-10, -4] } }, C.def, 830, 1940, 1.3);
  return c.open + s + sepia + c.close + SHADE(700, 0.4) + tag("WHO KNOWS?", k - 2, 1720, LIME); }

// ---------- 2 · Liverpool, 1889: o Everton acha que marcou → o árbitro cruza os braços ----------
function shEverton(l, len, kR) {
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.0, s1: 1.08, x0: -20, x1: 20 }], 540, 1150), j = Math.abs(Math.sin(l * 0.3));
    let s = night("bgE", "#1a3a8a", "#4a7ac0") + `<g opacity="0.5">${crowd(-20, 300, 1120, 700, ["#3a3a3a", "#6a5a4a", "#c8b89a"], 29, l, 0.8, 10, 26)}</g>` + `<rect y="1400" width="1080" height="520" fill="#2e8a2a"/>`;
    s += whoV("front", { armL: [150, -20], armR: [150, -20], handL: "fist", handR: "fist", bob: -22 * j, face: { mouth: "shout", brow: 0.9, eyes: "happy" } }, C.atk, 540, 1900, 1.45);
    return c.open + s + sepia + c.close + SHADE(700, 0.4) + tag("LIVERPOOL · 1889", l - 3, 1720, LIME); }
  const k = l - kR, c = camBlock(k, len - kR, [{ s0: 1.0, s1: 1.2 }], 540, 1050), u = BZ.out(clamp(k / 10));
  let s = night("bgE2", "#1a3a8a", "#4a7ac0") + face(C.ref, { mouth: "press", brow: -0.4, look: [0, 0] }, l, { s: 2.6, hy: 860, rot: 7 * Math.sin(k * 0.45) }).svg;
  s += `<g opacity="${f2(u)}"><path d="M300,1500 L780,1380" stroke="#141414" stroke-width="120" stroke-linecap="round"/><path d="M780,1500 L300,1380" stroke="#1c1c1c" stroke-width="120" stroke-linecap="round"/><circle cx="300" cy="1380" r="52" fill="#e9bc98" stroke="#8c5538" stroke-width="8"/><circle cx="780" cy="1380" r="52" fill="#e9bc98" stroke="#8c5538" stroke-width="8"/></g>`;
  return c.open + s + sepia + c.close + SHADE(700, 0.4) + tag("NO GOAL", k - 4, 1720, LIME); }

// ---------- 3 · o engenheiro desenha o "bolso" atrás das traves → o esboço vira rede ----------
function sketch(l, u, real) { let s = `<rect x="140" y="560" width="800" height="900" rx="10" fill="#f2ead2" stroke="#b8a888" stroke-width="6"/>`;
  const ink = real ? "#e8e4d4" : "#2a3a6a", w = real ? 4 : 6;
  s += `<path d="M300,1300 L300,800 L780,800 L780,1300" stroke="${ink}" stroke-width="${w + 6}" fill="none"/>`;
  const n = Math.floor(u * 16); let m = "";
  for (let i = 0; i < Math.min(n, 8); i++) m += `<path d="M${300 + i * 60},800 Q${330 + i * 60},1000 ${330 + i * 64},1300" stroke="${ink}" stroke-width="${w}" fill="none"/>`;
  for (let j = 0; j < Math.max(0, n - 8); j++) m += `<path d="M300,${860 + j * 55} Q540,${900 + j * 55} 780,${860 + j * 55}" stroke="${ink}" stroke-width="${w}" fill="none"/>`;
  return s + m; }
function shSketch(l, len, kD) {
  if (l < kD) { const c = camBlock(l, kD, [{ s0: 1.0, s1: 1.14 }], 540, 1050), u = clamp(l / (kD - 4));
    let s = night("bgS", "#6a3a10", "#a8642a") + sketch(l, u, false);
    const t = Math.min(15, Math.floor(u * 16)), px = t < 8 ? 330 + t * 62 : 540 + 200 * Math.sin(l * 0.5), py = t < 8 ? 1100 : 860 + (t - 8) * 55;
    s += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(30)"><rect x="-14" y="-300" width="28" height="300" rx="6" fill="#e8c04a" stroke="#6a5020" stroke-width="5"/><path d="M-14,0 L0,30 L14,0 Z" fill="#2a2a2a"/></g>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("A POCKET FOR THE BALL", l - 3, 1720, LIME); }
  const k = l - kD, c = camBlock(k, len - kD, [{ s0: 1.0, s1: 1.2, x0: -20, x1: 20 }], 540, 1100);
  return c.open + night("bgS2", "#1a3a8a", "#4a7ac0") + face(C.eng, { mouth: k > 12 ? "smile" : "press", brow: 0.4, look: [8, 4] }, l, { s: 2.8, hy: 840 + 14 * Math.max(0, Math.sin(k * 0.35)), rot: 3 * Math.sin(k * 0.15) }).svg + sepia + c.close + SHADE(700, 0.4) + tag("JOHN BRODIE", k - 2, 1720, LIME); }

// ---------- 4 · 1891, as redes no lugar: a bola estufa a rede (freeze) → o túnel sob o rio → a rede brilhando ("proudest idea") ----------
function shNets(l, len, kT, kP) {
  if (l < kT) { const c = camBlock(l, kT, [{ s0: 1.08, s1: 1.0 }], 540, 1000), u = clamp((l - 4) / 10), bulge = 70 * Math.sin(Math.PI * clamp((l - 14) / 16));
    return c.open + night("bgN", "#0a2a4a", "#1a6a8a") + goal(l, { net: 1, bulge }) + ball(lerp(540, 560, u), lerp(1700, 950 - bulge * 0.5, u), lerp(60, 40, u)) + sepia + c.close + SHADE(700, 0.4) + tag("1891", l - 14, 1720, LIME); }
  if (l < kP) { const k = l - kT, c = camBlock(k, kP - kT, [{ s0: 1.0, s1: 1.12 }], 540, 1100);
    let s = night("bgT", "#3a5a7a", "#9ab8d0") + `<rect y="700" width="1080" height="380" fill="#3a6a8a"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M${-100 + ((i * 260 + k * 6) % 1300)},${780 + i * 50} q60,-20 120,0" stroke="#9ac0d8" stroke-width="6" fill="none"/>`).join("");
    s += `<rect y="1080" width="1080" height="840" fill="#6a4a2a"/><path d="M-50,1500 Q540,1300 1130,1500 L1130,1700 Q540,1500 -50,1700 Z" fill="#2a1a10" stroke="#c8a060" stroke-width="10"/>`;
    for (let i = 0; i < 6; i++) s += `<circle cx="${f2((i * 200 + k * 14) % 1200 - 60)}" cy="${f2(1560 - 60 * Math.sin(((i * 200 + k * 14) % 1200) / 1200 * Math.PI))}" r="12" fill="#ffd98a"/>`;
    return c.open + s + sepia + c.close + SHADE(700, 0.4) + tag("A TUNNEL UNDER A RIVER", k - 2, 1720, LIME); }
  const k = l - kP, c = camBlock(k, len - kP, [{ s0: 1.0, s1: 1.15 }], 540, 950);
  return c.open + night("bgP", "#0a2a4a", "#1a6a8a") + goal(l, { net: 1, bulge: 20 * Math.sin(k * 0.15) }) + glow(540, 950, 520, 460, 0.3 + 0.1 * Math.sin(k * 0.2), "#ffe6a0", "p") + sepia + c.close + SHADE(700, 0.4) + tag("HIS PROUDEST IDEA", k - 2, 1720, LIME); }

const S = { ar: q(SEG[1][0]) - 2, ev: q(SEG[2][0]) - 2, sk: q(SEG[3][0]) - 2, ne: q(SEG[4][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.ar) { sc = shHook(f, S.ar); tx = textStatic("WAS IT", 99, { size: 140, y: 370, maxW: 900 }) + textStatic("IN?", 0, { size: 140, y: 370 + 132, maxW: 900 }).replace(/#b8f135/gi, YEL); }
  else if (f < S.ev) sc = shArgue(f - S.ar, S.ev - S.ar, q(T.point) - S.ar);
  else if (f < S.sk) sc = shEverton(f - S.ev, S.sk - S.ev, q(T.ref) - S.ev);
  else if (f < S.ne) sc = shSketch(f - S.sk, S.ne - S.sk, q(T.done) - S.sk);
  else if (f < S.end) sc = shNets(f - S.ne, S.end - S.ne, q(T.tunnel) - S.ne, q(T.proud) - S.ne);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }
  if (f < S.end && f >= S.ar) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("THE NET|OR VAR?", 1, l, { size: 130, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.12"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
