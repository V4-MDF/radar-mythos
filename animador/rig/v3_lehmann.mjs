// Football Mythos · #123 "Lehmann Hid a Secret in His Sock 📝" — LEVE (~24 s, loop) · história engraçada real (objeto-símbolo).
// Copa 2006, Alemanha × Argentina nos pênaltis: o papel com as dicas; defendeu Ayala e Cambiasso — e o nome do Cambiasso não estava no papel.
// Papel com rabiscos e setas, nenhum nome legível. Camisas lisas, sem escudo, sem nome nas costas.
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Lehmann hid a secret in his sock.", "World Cup 2006. Germany against Argentina. Penalties.", "Before every kick, he pulled out a tiny paper.", "His coach had written where Argentina's shooters like to aim.", "He saved Ayala. The paper looked like magic.", "Then Cambiasso stepped up. Lehmann read the paper again…", "Saved. Germany through.", "Paper or bluff?", "Cambiasso's name wasn't on it."];
export const PLAN = [[0.06, 2.06], [2.34, 5.84], [6.12, 8.44], [8.72, 11.8], [12.08, 14.24], [14.52, 17.32], [17.6, 18.84], [19.12, 20.02], [20.85, 22.29]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).lehmann, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).lehmann; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.3 * 24);
const T = { ayala: 12.51, magic: 13.1, camb: 14.69, read: 16.31 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[7][1]) + 2, q(SEG[8][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(SEG[6][0]) + 8, q(SEG[6][0]) + 26]];
export let DOODLE = 0;
const C = castL1Plain("p123_lehmann");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 6, 7, 4, 1, 1, 0, 0, 99];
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
// papelzinho: open 0 (dobrado) .. 1 (aberto); s escala; glowA brilho; list = lista sem o nome
function paper(x, y, s, rot, open = 1, glowA = 0, list = false) { const w = lerp(60, 300, open), h = lerp(90, 380, open);
  let g = `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})">`;
  if (glowA > 0) g += `<ellipse rx="${f2(w * 0.9)}" ry="${f2(h * 0.8)}" fill="#fff3a0" fill-opacity="${f2(0.35 * glowA)}"/>`;
  g += `<rect x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" rx="6" fill="#f6f2e4" stroke="#8a7a5a" stroke-width="5"/>`;
  if (open > 0.6) { const o = clamp((open - 0.6) / 0.4);
    for (let i = 0; i < 7; i++) { const yy = -h / 2 + 40 + i * 46; g += `<path d="M${f2(-w / 2 + 24)},${f2(yy)} q14,-8 28,0 t28,0 t28,0" stroke="#3a3a4a" stroke-width="5" fill="none" opacity="${f2(0.7 * o)}"/>` +
      (list ? "" : `<path d="M${f2(w / 2 - 70)},${f2(yy)} ${i % 2 ? "l40,0 m-12,-10 l12,10 l-12,10" : "l-40,0 m12,-10 l-12,10 l12,10"}" stroke="#2a5aa8" stroke-width="6" fill="none" opacity="${f2(o)}"/>`); }
    g += `<path d="M${f2(-w / 2)},${f2(h * 0.1)} L${f2(w / 2)},${f2(h * 0.12)}" stroke="#c8bfa0" stroke-width="3"/>`; }
  return g + `</g>`; }
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#f4f4f0", "#14161c", "#75aadb", "#d8263a"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const goalBig = () => `<path d="M120,1480 L120,760 L960,760 L960,1480" stroke="#f4f4f0" stroke-width="26" fill="none"/>` + Array.from({ length: 15 }, (_, i) => `<path d="M${120 + i * 60},760 L${120 + i * 60},1480" stroke="#e8e8e8" stroke-width="2" opacity="0.35"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
// Lehmann de corpo inteiro (feet y), papel saindo da meia
function lehFull(l, x, y, s, o = {}) { return whoV("front", o.pose ?? { armL: [20, 40], armR: [30, 70], handR: "open", face: { mouth: "press", brow: -0.4, look: o.look ?? [-8, 0] } }, C.leh, x, y, s); }

// ---------- 0 · gancho = capa: o papel saindo da meia, olhar desconfiado. A cada 0,5 s: papel aparece → olhar de lado → push-in na meia → papel abre ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  const rise = 1, look = b === 1 || b >= 3 ? [-10, 2] : [0, 2];
  const push = end ? 1.0 + 0.1 * (1 - BZ.io(clamp(l / len))) : b < 2 ? 1.0 + 0.04 * BZ.io(clamp(l / 24)) : b === 2 ? 1.04 + 0.3 * BZ.io(clamp((l - 24) / 10)) : 1.34 - 0.24 * BZ.io(clamp((l - 36) / Math.max(1, len - 36)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 560, b >= 2 && !end ? 1350 : 1050);
  let s = bg("bgH", "#1f4a2a", "#04100a") + glow(540, 900, 600, 600, 0.3, "#c8f0c8", "h") + face(C.leh, { mouth: "press", brow: -0.6, look }, l, { s: 2.9, hy: 760, armL: [6, -100], armR: [6, -100] });
  s += paper(620, lerp(1950, 1400, rise), 2.3, -10, b >= 3 && !end ? 0.25 * clamp((l - 36) / 10) : 0, 0.7);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · Copa 2006, Alemanha × Argentina, pênaltis: Lehmann caminha para o gol ----------
function shWalk(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.55, s1: 1.65 }], 540, 1150) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1400);
  let s = pitch(cl ? "bgW2" : "bgW") + whoV("front", runFront(l * 0.25, { face: { mouth: "press", brow: 0.5 } }), C.leh, 540, 1900, 1.1);
  return c.open + s + c.close + SHADE(720, 0.4) + (cl ? board("PENALTIES", k - 2, 1700, YEL) : board("GER vs ARG · 2006", l, 1700)); }

// ---------- 2 · antes de cada cobrança tira o papelzinho e lê ----------
function shRead(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12 }], 540, 950), op = BZ.out(clamp((l - 8) / 12));
  let s = bg("bgR", "#1f4a2a", "#04100a") + face(C.leh, { mouth: "press", brow: -0.3, look: [0, 8] }, l, { s: 3.0, hy: 760, armL: [6, -100], armR: [6, -100] });
  s += paper(560, lerp(1700, 1280, BZ.out(clamp(l / 10))), 1.1, -6, op, 0.3);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("TINY PAPER", l - 6, 1720, YEL); }

// ---------- 3 · o técnico escreveu para onde os argentinos gostam de chutar: close do papel com setas ----------
function shNotes(l, len) { const kc = Math.round(len * 0.45);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
    let s = bg("bgN", "#3a3d44", "#0c0d10") + whoV("front", { armL: [30, 90], armR: [40, 110], handR: "fist", face: { mouth: "press", brow: 0.3, look: [0, 8] } }, C.gkc, 540, 1000 + 700 * 1.8, 1.8, { close: true }) + paper(560, 1550, 0.9, -4, 1, 0) +
      `<rect x="${f2(480 + 140 * clamp(l / kc))}" y="1440" width="14" height="140" rx="6" fill="#d8a020" transform="rotate(25 540 1500)"/>`;
    return c.open + s + c.close + SHADE(720, 0.3); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.6, s1: 1.75 }], 540, 1000);
  return c.open + bg("bgN2", "#5a4a2a", "#140e06") + paper(540, 1000, 1.6, -3, 1, 0.2) + c.close + tag("WHERE THEY SHOOT", k - 2, 1720, YEL); }

// ---------- 4 · defende o Ayala; o papel parece mágica ----------
function save(l, len, o) { const kD = o.kD, dive = BZ.out(clamp((l - kD) / 8)), c = camBlock(l, len, [{ s0: o.s0 ?? 1.0, s1: (o.s0 ?? 1.0) + 0.1 }], 540, 1100), side = o.side ?? -1;
  let s = pitch(o.id) + goalBig();
  s += `<g transform="rotate(${f2(side * 60 * dive)} ${f2(540 + side * 90 * dive)} 1150)">` + whoV("front", { armL: [lerp(60, 165, dive), 0], armR: [lerp(60, 165, dive), 0], handL: "open", handR: "open", face: { mouth: dive > 0.3 ? "shout" : "press", brow: 0.9 } }, C.leh, 540 + side * 90 * dive, 1480, 0.95) + `</g>`;
  const bu = clamp((l - kD + 6) / 8), out = clamp((l - kD - 2) / 10);
  s += ball(lerp(560, 540 + side * 330, bu) + side * 200 * out, lerp(1800, 1120, bu) - 300 * out, lerp(36, 26, bu));
  if (l >= kD && l < kD + 8) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.3 * (1 - (l - kD) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.4); }
function shAyala(l, len) { const kM = q(T.magic) - S.aya;
  if (l < kM) return save(l, kM, { id: "bgA", kD: kM - 14, side: -1 }) + board("SAVED · AYALA", l - (kM - 14), 1700, YEL);
  const k = l - kM, c = camBlock(k, len - kM, [{ s0: 1.1, s1: 1.25 }], 540, 1000);
  return c.open + bg("bgM", "#2a1a4a", "#06040e") + paper(540, 1000, 1.4, -4 + 3 * Math.sin(k * 0.2), 1, 0.6 + 0.4 * Math.sin(k * 0.3)) +
    Array.from({ length: 16 }, (_, i) => { const a = i * 0.39 + k * 0.05, r = 380 + 40 * Math.sin(k * 0.2 + i); return `<circle cx="${f2(540 + r * Math.cos(a))}" cy="${f2(1000 + r * 1.2 * Math.sin(a))}" r="${f2(6 + 4 * Math.sin(k * 0.4 + i))}" fill="#fff3a0" fill-opacity="0.8"/>`; }).join("") + c.close + tag("MAGIC?", k - 4, 1720, YEL); }

// ---------- 5 · Cambiasso vem para a bola; Lehmann lê devagar, encarando ----------
function shCamb(l, len) { const kR = q(T.read) - S.camb;
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
    let s = pitch("bgC") + whoV("front", { ...runFront(l * 0.2, { face: { mouth: "press", brow: 0.8 } }) }, C.cam, 540, lerp(1700, 1880, clamp(l / kR)), lerp(0.9, 1.15, clamp(l / kR))) + ball(620, 1860, 30);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("CAMBIASSO?", l - 4, 1720, YEL); }
  const k = l - kR, c = camBlock(k, len - kR, [{ s0: 1.0, s1: 1.15 }], 540, 950);
  let s = bg("bgC2", "#1f4a2a", "#04100a") + face(C.leh, { mouth: "press", brow: -0.8, look: k < 14 ? [0, 8] : [-10, 0] }, l, { s: 3.0, hy: 760, armL: [6, -100], armR: [6, -100] }) + paper(560, 1300, 1.1, -6, 1, 0.2);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 6 · defende de novo (freeze); Alemanha passa ----------
function shSaved(l, len) { const fz = l >= 8 && l < 26, lt = fz ? 8 : l >= 26 ? l - 18 : l;
  return save(lt, len - 18, { id: "bgS", kD: 2, side: 1, s0: 1.15 }) + board(l >= 26 ? "GERMANY THROUGH" : "SAVED AGAIN", l - 4, 1700, YEL); }

// ---------- 7 · papel ou blefe? ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.5 : 1.0, s1: sw ? 1.6 : 1.08 }], 540, sw ? 900 : 1000);
  let s = `<rect width="540" height="1920" fill="#e8dcb8"/><rect x="540" width="540" height="1920" fill="#1f4a2a"/>` + paper(270, 1050, 1.0, -6, 1, 0.3);
  s += face(C.leh, { mouth: "smile", brow: 0.3, look: [-6, 0], eyes: sw && (l % 24) < 4 ? "closed" : undefined }, l, { s: 1.7, hy: 900, cx: 810 }) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("PAPER OR BLUFF?", l - 4, 1700, YEL); }

// ---------- 8 · a lista sem o nome → volta ao quadro 0 ----------
function shEnd(l, len) { const kE = len - 28;
  if (l < kE) { const c = camBlock(l, kE, [{ s0: 1.2, s1: 1.4 }], 540, 1000);
    return c.open + bg("bgE", "#5a4a2a", "#140e06") + paper(540, 1000, 1.6, -3, 1, 0, true) + `<g transform="translate(540 1000) rotate(-12)" opacity="${f2(clamp((l - 6) / 6))}"><rect x="-330" y="-70" width="660" height="140" rx="16" fill="none" stroke="${RED}" stroke-width="14"/><text y="34" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="${RED}">NOT ON THE LIST</text></g>` + c.close; }
  return shHook(l - kE, 28, { end: true }); }

const S = { walk: q(SEG[1][0]) - 2, read: q(SEG[2][0]) - 2, notes: q(SEG[3][0]) - 2, aya: q(SEG[4][0]) - 2, camb: q(SEG[5][0]) - 2, saved: q(SEG[6][0]) - 2, duel: q(SEG[7][0]) - 2, end: q(SEG[8][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("SECRET IN HIS", 99, { size: 124, y: 320, maxW: 900 }) + textStatic("SOCK", 0, { size: 124, y: 320 + 120, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.walk) { sc = shHook(f, S.walk); tx = title(); }
  else if (f < S.read) sc = shWalk(f - S.walk, S.read - S.walk);
  else if (f < S.notes) sc = shRead(f - S.read, S.notes - S.read);
  else if (f < S.aya) sc = shNotes(f - S.notes, S.aya - S.notes);
  else if (f < S.camb) sc = shAyala(f - S.aya, S.camb - S.aya);
  else if (f < S.saved) sc = shCamb(f - S.camb, S.saved - S.camb);
  else if (f < S.duel) sc = shSaved(f - S.saved, S.duel - S.saved);
  else if (f < S.end) sc = shDuel(f - S.duel, S.end - S.duel);
  else sc = shEnd(f - S.end, N - S.end);
  if (f >= S.walk && f < S.end) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end, kE = N - S.end - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[8].toUpperCase(), 1, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
