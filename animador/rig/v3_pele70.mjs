// Football Mythos · #88 "Pelé's Most Famous Goal Never Happened. Why?" — PRINCIPAL (~40 s, loop) · história.
// Brasil × Uruguai, semifinal de 1970: o drible de corpo no Mazurkiewicz sem tocar na bola, e o chute que saiu rente à trave.
// Camisas lisas (sem escudo/número). v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Pelé's most famous goal never happened. Why?", "Mexico, 1970. World Cup semi-final. Brazil against Uruguay.", "Tostão slides a pass through. But watch the keeper…", "Mazurkiewicz sprints off his line. Pelé gets there first.", "And he does… nothing. He never touches the ball.", "The ball rolls one way. Pelé runs the other.", "The keeper is frozen, facing nowhere. But it's not over…", "Pelé circles back to the ball. Tight angle. Goal wide open.", "Pelé or Maradona: who finishes this chance?", "He shoots…", "Wide. Just past the far post. And that's how…"];
export const PLAN = [[0.08, 3.25], [3.67, 8.93], [9.35, 12.71], [13.13, 16.65], [17.07, 19.67], [20.09, 22.77], [23.19, 26.34], [26.76, 30.5], [30.92, 33.6], [34.62, 35.12], [35.54, 38.74]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).pele70, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).pele70; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.4 * 24);
const T = { watch: 11.0, first: 15.3, nothing: 18.2, frozen: 23.82, over: 25.55, past: 36.4 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[8][1]) + 2, q(SEG[9][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.frozen), q(T.frozen) + 18]];
export let DOODLE = 0;
const C = castL1Plain("p88_pele70");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 6, 8, 3, 3, 3, 8, 0, 1, 99];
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
const pitch = (id, sky = ["#3a7ac0", "#9ad0f0"], cols = ["#f7d117", "#75aadb", "#f4f4f0", "#009b3a"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#3a9a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#35a038" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
const arrow = (x, y, dir, u, col = YEL) => `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(dir)} 1)" opacity="${f2(u)}"><path d="M0,0 L${f2(220 * u)},0" stroke="${col}" stroke-width="22" stroke-linecap="round"/><path d="M${f2(220 * u - 10)},-50 L${f2(220 * u + 50)},0 L${f2(220 * u - 10)},50Z" fill="${col}"/></g>`;
const goalSide = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 L0,-360 L-260,-300 L-260,60Z" fill="#0c1a10" fill-opacity="0.25"/><path d="M0,40 L0,-360 L-260,-300 L-260,80" stroke="#f4f4f0" stroke-width="18" fill="none"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${-i * 52},${-360 + i * 12} L${-i * 52},${40 + i * 8}" stroke="#e8e8e8" stroke-width="2" opacity="0.4"/>`).join("") + `</g>`;
const peClose = (l, o = {}) => face(C.pele, { mouth: o.mouth ?? "smile", brow: o.brow ?? 0.5, look: o.look ?? [0, 0] }, l, { s: o.s ?? 2.9, hy: o.hy ?? 780, cx: o.cx, rot: o.rot ?? 0 });

// ---------- 0 · gancho = capa: a finta. A cada 0,5 s: corpo pende → olhos para o outro lado → bola passa → push-in no sorriso ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  const lean = end ? 1 : b === 0 ? 0.6 + 0.4 * BZ.out(clamp(l / 10)) : 1, look = b >= 1 || end ? [10, 0] : [0, 0];
  const push = end ? 1.0 + 0.1 * (1 - BZ.io(clamp(l / len))) : b < 3 ? 1.0 + 0.1 * clamp(l / 36) : 1.05 + 0.3 * BZ.io(clamp((l - 36) / 9)) - (b >= 4 ? 0.25 * BZ.io(clamp((l - 48) / Math.max(1, len - 48))) : 0);
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, b >= 3 && !end ? 980 : 950);
  let s = bg("bgH", "#0e7a4a", "#02200e") + glow(540, 900, 560, 520, 0.35, "#f7e070", "h") + peClose(l, { rot: -10 * lean, look, mouth: "grin" });
  const bu = end ? 0 : b === 2 ? clamp((l - 24) / 12) : b > 2 ? 1 : 0;
  s += ball(lerp(1180, -120, bu), 1230 - 40 * Math.sin(Math.PI * bu), 110);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · México 1970, semifinal, Brasil × Uruguai ----------
function shSemi(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1300) : camBlock(l, kc, [{ s0: 1.0, s1: 1.1, x0: -40, x1: 40 }], 540, 1100);
  if (!cl) { let s = pitch("bgS") + glow(800, 300, 400, 300, 0.6, "#fff6c0", "sun"); return c.open + s + c.close + SHADE(720, 0.35) + board("SEMI-FINAL · 1970", l, 1700); }
  let s = pitch("bgS2") + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0" opacity="0.6"/>` + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "smile", brow: 0.4 } }, C.pele, 300, 1900, 1.15) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.uru, 780, 1900, 1.15);
  return c.open + s + c.close + SHADE(720, 0.35) + board("BRAZIL vs URUGUAY", k, 1700, YEL); }

// ---------- 2 · o passe do Tostão (câmera segue a bola) → "watch the keeper" ----------
function shPass(l, len) { const kW = q(T.watch) - S.pass;
  if (l < kW) { const u = BZ.io(clamp(l / kW)), bx = lerp(180, 900, u), by = lerp(1820, 1250, u), c = camBlock(l, kW, [{ s0: 1.3, s1: 1.3, x0: 300, x1: -300 }], 540, 1500);
    let s = pitch("bgP") + `<path d="M180,1820 L${f2(bx)},${f2(by)}" stroke="#f4f4f0" stroke-width="10" stroke-dasharray="30 24" opacity="0.7"/>` + whoV("front", { armL: [60, 0], armR: [40, -40], face: { mouth: "press", brow: 0.6 } }, C.tos, 180, 1900, 0.9) + ball(bx, by, 30);
    return c.open + s + c.close + SHADE(720, 0.35) + tag("THE PASS", l - 4, 1720, YEL); }
  const k = l - kW, c = camBlock(k, len - kW, [{ s0: 1.4, s1: 1.7, y0: 20, y1: -30 }], 540, 850);
  return c.open + bg("bgK", "#3a3d44", "#0c0d10") + face(C.maz, { mouth: "press", brow: 0.9, look: [0, 0] }, l, { s: 2.9, hy: 760, armL: [6, -100], armR: [6, -100] }) + c.close + SHADE(700, 0.35) + tag("THE KEEPER", k - 2, 1720, YEL); }

// ---------- 3 · Mazurkiewicz dispara para fora da área; Pelé chega antes ----------
function shRush(l, len) { const kF = q(T.first) - S.rush;
  if (l < kF) { const u = clamp(l / kF), c = camBlock(l, kF, [{ s0: 1.0, s1: 1.1 }], 540, 1400);
    let s = pitch("bgR") + whoV("front", { ...runFront(l * 0.5, { face: { mouth: "shout", brow: 0.9 } }), armL: [100, 10], armR: [100, 10] }, C.maz, 540, lerp(1700, 1960, u), lerp(0.7, 1.3, u)) + ball(540, 1880, 30);
    return c.open + s + c.close + SHADE(720, 0.35); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.1, s1: 1.2 }], 540, 1300), u = BZ.out(clamp(k / 12));
  let s = pitch("bgR2") + whoV("front", { armL: [100, 10], armR: [100, 10], handL: "open", handR: "open", face: { mouth: "shout", brow: 0.9 } }, C.maz, 760, 1900, 1.1) + whoV("front", runFront(l * 0.5, { face: { mouth: "smile", brow: 0.6 } }), C.pele, lerp(160, 360, u), 1900, 1.1) + ball(520, 1860, 32);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("PELÉ FIRST", k - 2, 1720, YEL); }

// ---------- 4 · e ele não faz… nada: câmera lenta, zoom na bola entre os dois ----------
function shNothing(l, len) { const u = BZ.io(clamp(l / len)), c = camBlock(l, len, [{ s0: 1.2, s1: 1.7 }], 540, 1700);
  let s = pitch("bgN") + `<rect width="1080" height="1920" fill="#1a2a4a" fill-opacity="0.3"/>` + whoV("front", { armL: [100, 10], armR: [100, 10], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.maz, 760, 1900, 1.1);
  s += `<g transform="rotate(${f2(-7 * u)} 330 1900)">` + whoV("front", { armL: [80, 0], armR: [20, 40], face: { mouth: "smile", brow: 0.4, look: [-10, 0] } }, C.pele, 330, 1900, 1.1) + `</g>` + ball(lerp(500, 560, u), 1860, 32);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("…NOTHING", l - 10, 1720, YEL); }

// ---------- 5 · a bola por um lado, Pelé pelo outro (tela dividida, setas) ----------
function shSplit(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, u = BZ.out(clamp((sw ? l - kc : l) / 10)), c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.3 : 1.0, s1: sw ? 1.45 : 1.15, x0: sw ? 20 : -20, x1: sw ? -20 : 20 }], sw ? 810 : 270, 1400);
  let s = `<rect width="540" height="1920" fill="#2a8a3a"/><rect x="540" width="540" height="1920" fill="#3a9a3a"/>` + whoV("front", { armL: [100, 10], armR: [100, 10], face: { mouth: "o", brow: 0.9, look: [8, 0] } }, C.maz, 540, 1700, 0.9);
  s += ball(lerp(480, 150, u), 1680, 30) + arrow(400, 1500, -1, u) + (sw ? whoV("front", runFront(l * 0.5, { face: { mouth: "smile", brow: 0.5 } }), C.pele, lerp(640, 900, BZ.out(clamp((l - kc) / 10))), 1700, 0.9) + arrow(680, 1500, 1, BZ.out(clamp((l - kc) / 10))) : "");
  s += `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag(sw ? "THE OTHER" : "ONE WAY", (sw ? l - kc : l) - 2, 1720, YEL); }

// ---------- 6 · o goleiro congelado, olhando para o lado errado (freeze) → "it's not over" ----------
function shFrozen(l, len) { const kF = q(T.frozen) - S.froz, kO = q(T.over) - S.froz, hold = l >= kF && l < kF + 18, lt = hold ? kF : l >= kF + 18 ? l - 18 : l;
  if (l < kO) { const c = camBlock(lt, kO - 18, [{ s0: 1.0, s1: 1.3, x0: 0, x1: 30 }], 540, 900);
    let s = bg("bgF", "#3a3d44", "#0c0d10") + face(C.maz, { mouth: "o", brow: 0.9, look: [12, 0] }, lt, { s: 2.9, hy: 760, rot: 8, armL: [60, 20], armR: [60, 20] });
    if (hold) s += `<rect width="1080" height="1920" fill="#9ac8ff" fill-opacity="0.12"/>`;
    return c.open + s + c.close + SHADE(700, 0.35) + tag("FROZEN", l - 4, 1720, "#9ac8ff"); }
  const k = l - kO, c = camBlock(k, len - kO, [{ s0: 1.4, s1: 1.5 }], 540, 1400);
  return c.open + pitch("bgF2") + whoV("front", runFront(l * 0.5, { face: { mouth: "press", brow: 0.8 } }), C.pele, 540, 1900, 1.1) + c.close + SHADE(720, 0.35); }

// ---------- 7 · Pelé dá a volta na bola: ângulo fechado, gol vazio ----------
function shOpen(l, len) { const kc = Math.round(len * 0.6);
  if (l >= kc) { const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.5, s1: 1.6, x0: -130, x1: -130 }], 810, 1320);
    return c.open + pitch("bgO2") + goalSide(980, 1500, 1.3) + `<rect width="1080" height="1920" fill="#fff6c0" fill-opacity="0.08"/>` + c.close + SHADE(720, 0.35) + tag("GOAL WIDE OPEN", k - 2, 1720, YEL); }
  const u = BZ.io(clamp(l / kc)), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.12, x0: -30, x1: 30 }], 540, 1300);
  let s = pitch("bgO") + goalSide(980, 1500, 1.3) + whoV("front", runFront(l * 0.5, { face: { mouth: "press", brow: 0.8, look: [8, 0] } }), C.pele, lerp(200, 420, u), 1900, 1.1) + ball(lerp(280, 500, u), 1870, 32);
  s += whoV("front", { armL: [60, 20], armR: [60, 20], face: { mouth: "o", brow: 0.9 } }, C.maz, 160, 1500, 0.55);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("TIGHT ANGLE", l - 8, 1720, YEL); }

// ---------- 8 · duelo: Pelé × Maradona ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.08 }], 540, sw ? 1000 : 1100);
  let s = `<rect width="540" height="1920" fill="${sw ? "#a88a00" : "#f7d117"}"/><rect x="540" width="540" height="1920" fill="${sw ? "#2a5a8a" : "#75aadb"}"/>`;
  s += whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "smile", brow: 0.4 } }, C.pele, 270, 1980, 1.25) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.dm, 810, 1980, 1.25) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("OR", l - 4, 1700, YEL); }

// ---------- 9 · ele chuta… (câmera lenta) ----------
function shShoot(l, len) { const u = clamp(l / (len + 10)), c = camBlock(l, len, [{ s0: 1.2, s1: 1.4 }], 640, 1600);
  let s = pitch("bgK2") + goalSide(980, 1500, 1.3) + whoV("front", { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, C.pele, 420, 1900, 1.1) + ball(lerp(520, 640, u), lerp(1860, 1760, u), 32);
  return c.open + s + c.close + SHADE(720, 0.35); }

// ---------- 10 · pra fora, rente à trave; torcida com as mãos na cabeça → volta à finta (loop) ----------
function shWide(l, len) { const kE = len - 28, kP = q(T.past) - S.wide;
  if (l >= kE) return shHook(l - kE, 28, { end: true });
  if (l < kP + 8) { const u = clamp(l / (kP + 8)), c = camBlock(l, kP + 8, [{ s0: 1.5, s1: 1.6 }], 900, 1300);
    let s = pitch("bgW") + goalSide(980, 1500, 1.3) + ball(lerp(640, 1060, u), lerp(1760, 1180, u), lerp(32, 22, u));
    return c.open + s + c.close + SHADE(720, 0.35) + tag("WIDE", l - kP + 14, 1720, "#ff8a8a"); }
  const k = l - kP - 8, c = camBlock(k, kE - kP - 8, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
  let s = pitch("bgW2") + [C.tos, C.pele, C.tos].map((M, i) => whoV("front", { armL: [150, 160], armR: [150, 160], handL: "open", handR: "open", face: { mouth: "o", brow: -0.6 } }, M, 260 + i * 280, 1900 - (i === 1 ? 0 : 40), i === 1 ? 1.1 : 0.95)).join("");
  return c.open + s + c.close + SHADE(720, 0.35); }

const S = { semi: q(SEG[1][0]) - 2, pass: q(SEG[2][0]) - 2, rush: q(SEG[3][0]) - 2, noth: q(SEG[4][0]) - 2, split: q(SEG[5][0]) - 2, froz: q(SEG[6][0]) - 2, open: q(SEG[7][0]) - 2, duel: q(SEG[8][0]) - 2, sh: q(SEG[9][0]) - 2, wide: q(SEG[10][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("PELÉ'S GOAL", 99, { size: 120, y: 320, maxW: 900 }) + textStatic("THAT WASN'T", 1, { size: 120, y: 320 + 118, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.semi) { sc = shHook(f, S.semi); tx = title(); }
  else if (f < S.pass) sc = shSemi(f - S.semi, S.pass - S.semi);
  else if (f < S.rush) sc = shPass(f - S.pass, S.rush - S.pass);
  else if (f < S.noth) sc = shRush(f - S.rush, S.noth - S.rush);
  else if (f < S.split) sc = shNothing(f - S.noth, S.split - S.noth);
  else if (f < S.froz) sc = shSplit(f - S.split, S.froz - S.split);
  else if (f < S.open) sc = shFrozen(f - S.froz, S.open - S.froz);
  else if (f < S.duel) sc = shOpen(f - S.open, S.duel - S.open);
  else if (f < S.sh) sc = shDuel(f - S.duel, S.sh - S.duel);
  else if (f < S.wide) sc = shShoot(f - S.sh, S.wide - S.sh);
  else sc = shWide(f - S.wide, N - S.wide);
  if (f >= S.semi && f < S.wide) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.wide) { const l = f - S.wide, kE = N - S.wide - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[10].toUpperCase(), 0, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
