// Football Mythos · #60 "Why Did Messi Cry on His Argentina Debut?" — LEVE (~23 s, loop) · história.
// Hungria × Argentina, Budapeste, 17/08/2005: entrou do banco, puxado pela camisa, soltou o braço, vermelho com menos de 1 minuto em campo.
// Camisas lisas (sem escudo/nome/número); árbitro genérico (sem rosto no lance do cartão).
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Why did Messi cry on his Argentina debut?", "August 2005. Budapest. Messi is eighteen.", "He comes off the bench. First touch of the ball…", "Then a defender grabs his shirt.", "But that's not the strange part. Messi pulls his arm free… and it catches the defender.", "Ref or Messi: whose side are you on?", "Straight red. Under a minute played. He walked off crying…"];
export const PLAN = [[0.06, 2.97], [3.25, 6.59], [6.87, 9.04], [9.32, 11.19], [11.47, 15.65], [15.93, 17.93], [18.76, 21.64]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi05, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi05; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.4 * 24);
const T = { budapest: 4.4, touch: 8.0, messi: 12.67, catches: 14.45, red: 18.73, minute: 19.56, walked: 20.74 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[5][1]) + 2, q(SEG[6][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.red) + 6, q(T.red) + 24]];
export let DOODLE = 0;
const C = castL1Plain("p60_messi05");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 5, 3, 9, 0, 99];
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
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#d8263a", "#f4f4f0", "#75aadb", "#14161c"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
const clock = (x, y, s, sec, op = 1) => { const a = (sec / 60) * 2 * Math.PI; return `<g transform="translate(${x} ${y}) scale(${f2(s)})" opacity="${f2(op)}"><circle r="70" fill="#14161c" stroke="#f4f4f0" stroke-width="8"/><path d="M0,0 L0,-52" stroke="#f4f4f0" stroke-width="5"/><path d="M0,0 L${f2(52 * Math.sin(a))},${f2(-52 * Math.cos(a))}" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><circle r="8" fill="${RED}"/>` +
  `<text y="120" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#f4f4f0">0:${String(Math.floor(sec)).padStart(2, "0")}</text></g>`; };
const redCard = (x, y, s, rot) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><rect x="-70" y="-100" width="140" height="200" rx="12" fill="${RED}" stroke="#4a0610" stroke-width="6"/></g>`;
// mão do árbitro (sem rosto) com o cartão
const refHand = (x, y, s, up) => `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})"><rect x="-55" y="0" width="110" height="900" rx="40" fill="#14161c"/><rect x="-60" y="-10" width="120" height="60" rx="20" fill="#2a2d34"/><circle cy="-40" r="62" fill="#e8b48a" stroke="#6a3a1a" stroke-width="6"/>` + (up ? redCard(0, -170, 1.2, -6) : "") + `</g>`;
const mClose = (l, o = {}) => face(C.me, { mouth: o.mouth ?? "wobble", brow: o.brow ?? -0.7, look: o.look ?? [0, 2], tears: o.tears ?? 0.8, eyes: o.eyes }, l, { s: o.s ?? 3.1, hy: o.hy ?? 780, cx: o.cx, rot: o.rot ?? 0, armR: o.armR, handR: o.handR });

// ---------- 0 · gancho = capa: Messi com 18 anos, olhos marejados. A cada 0,5 s: lágrima brilha → olhar para baixo → push-in nos olhos → cronômetro no canto ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  const push = end ? 1.0 + 0.1 * (1 - BZ.io(clamp(l / len))) : b < 2 ? 1.0 + 0.04 * BZ.io(clamp(l / 24)) : b === 2 ? 1.04 + 0.3 * BZ.io(clamp((l - 24) / 10)) : 1.34 - 0.24 * BZ.io(clamp((l - 36) / Math.max(1, len - 36)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, b === 2 ? 760 : 950);
  let s = bg("bgH", "#6a1424", "#16030a") + glow(540, 900, 560, 520, 0.35, "#ffb0a0", "h") + mClose(l, { look: b === 1 ? [0, 8] : [0, 2], tears: end ? 0.8 : 0.6 + 0.3 * clamp(l / 12), armR: [40, 140], handR: "fist" });
  if (b === 0 && !end) s += `<circle cx="470" cy="${f2(830 + l * 3)}" r="14" fill="#fff" fill-opacity="${f2(0.8 * (1 - l / 12))}"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + (b >= 3 && !end ? clock(900, 1600, 0.9, 40, BZ.out(clamp((l - 36) / 6))) : ""); }

// ---------- 1 · Budapeste, 2005, 18 anos: estádio à noite, Messi na linha lateral ajeitando a camisa ----------
function shSide(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.6, s1: 1.7 }], 540, 1150) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -30, x1: 30 }], 540, 1400);
  let s = pitch(cl ? "bgS2" : "bgS") + `<rect x="0" y="1500" width="1080" height="10" fill="#f4f4f0" opacity="0.8"/>` + whoV("front", { armL: [20, 40], armR: [40, 120], handR: "fist", face: { mouth: "smile", brow: 0.2, look: [0, 2] } }, C.me, 540, 1880, 1.05);
  return c.open + s + c.close + SHADE(720, 0.4) + (cl ? board("AGE 18", k - 2, 1700, YEL) : board("BUDAPEST · 2005", l, 1700)); }

// ---------- 2 · entra do banco, primeiro toque ----------
function shOn(l, len) { const kT = q(T.touch) - S.on, c = l < kT ? camBlock(l, kT, [{ s0: 1.0, s1: 1.1 }], 540, 1400) : camBlock(l - kT, len - kT, [{ s0: 1.5, s1: 1.6 }], 540, 1500);
  let s = pitch("bgO") + whoV("front", runFront(l * 0.45, { face: { mouth: "smile", brow: 0.4 } }), C.me, 540, 1900, 1.15) + ball(l < kT ? lerp(900, 620, clamp(l / kT)) : 620 + 10 * Math.sin(l * 0.4), 1870, 32);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("FIRST TOUCH", l - kT, 1720, YEL); }

// ---------- 3 · o zagueiro agarra a camisa (tecido esticando) ----------
function shGrab(l, len) { const pull = BZ.out(clamp((l - 6) / 10)), c = camBlock(l, len, [{ s0: 1.25, s1: 1.4 }], 560, 1350);
  let s = pitch("bgG") + whoV("front", runFront(l * 0.3, { face: { mouth: "press", brow: 0.8 } }), C.me, 540, 1900, 1.15);
  s += `<path d="M${f2(650 + 120 * pull)},1330 Q${f2(620 + 40 * pull)},1300 600,1320 Q${f2(620 + 40 * pull)},1360 ${f2(650 + 120 * pull)},1370Z" fill="#f6f6f3" stroke="#5a6b7a" stroke-width="5"/>`;
  s += `<g transform="translate(${f2(lerp(1250, 790, pull))} 1350) rotate(-6)"><rect x="0" y="-55" width="600" height="110" rx="40" fill="${RED}" stroke="#4a0610" stroke-width="7"/><circle r="72" fill="#e8b48a" stroke="#6a3a1a" stroke-width="7"/></g>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("GRABBED", l - 10, 1720, "#ff8a8a"); }

// ---------- 4 · "the strange part": solta o braço → pega no zagueiro, que cai exagerando ----------
function shArm(l, len) { const kM = q(T.messi) - S.arm, kC = q(T.catches) - S.arm;
  if (l < kM) { const c = camBlock(l, kM, [{ s0: 1.1, s1: 1.25 }], 540, 950); return c.open + bg("bgA", "#1a2a4a", "#04060e") + mClose(l, { tears: 0, mouth: "press", brow: 0.9, look: [8, 0] }) + c.close + SHADE(700, 0.4); }
  const k = l - kM, sw = BZ.out(clamp((l - kC + 6) / 6)), fall = BZ.in(clamp((l - kC) / 14)), c = camBlock(k, len - kM, [{ s0: 1.0, s1: 1.12 }], 540, 1400);
  let s = pitch("bgA2") + whoV("front", { armL: [20, 20], armR: [lerp(40, 110, sw), lerp(80, -10, sw)], handR: "open", face: { mouth: "shout", brow: 0.9 } }, C.me, 480, 1900, 1.15);
  s += `<g transform="rotate(${f2(-75 * fall)} 820 1900)">` + whoV("front", { armL: [lerp(30, 150, fall), 0], armR: [lerp(30, 150, fall), 0], handL: "open", handR: "open", face: { mouth: fall > 0.2 ? "o" : "press", brow: 0.9, eyes: fall > 0.5 ? "closed" : undefined } }, C.hun, 820, 1900, 1.1) + `</g>`;
  if (l >= kC && l < kC + 8) s += `<g transform="translate(700 1250)" opacity="${f2(1 - (l - kC) / 8)}">` + Array.from({ length: 8 }, (_, i) => `<path d="M0,0 L${f2(80 * Math.cos(i * 0.785))},${f2(80 * Math.sin(i * 0.785))}" stroke="${YEL}" stroke-width="10"/>`).join("") + `</g>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("ARM FREE", k - 2, 1720, YEL); }

// ---------- 5 · árbitro ou Messi? mão do árbitro descendo ao bolso; tela dividida ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.4 : 1.0, s1: sw ? 1.5 : 1.08 }], 540, sw ? 950 : 1100);
  let s = `<rect width="540" height="1920" fill="#14161c"/><rect x="540" width="540" height="1920" fill="#3a6aa8"/>` + refHand(270, lerp(1000, 1250, clamp(l / len)), 1.6, false);
  s += mClose(l, { s: 1.7, hy: 900, cx: 810, tears: 0.4, mouth: "press", brow: -0.4 }) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("REF OR MESSI?", l - 4, 1700, YEL); }

// ---------- 6 · cartão vermelho (freeze), cronômetro antes de 1:00, sai chorando → volta ao quadro 0 ----------
function shRed(l, len) { const kR = q(T.red) - S.red, kW = q(T.walked) - S.red, kE = len - 28;
  if (l >= kE) return shHook(l - kE, 28, { end: true });
  if (l < kW) { const hold = l >= kR + 6 && l < kR + 24, lt = hold ? kR + 6 : l >= kR + 24 ? l - 18 : l, up = BZ.out(clamp((lt - kR + 4) / 8)), c = camBlock(lt, kW - 18, [{ s0: 1.0, s1: 1.15 }], 540, 1000);
    let s = bg("bgR", "#3a0a14", "#0a0204") + glow(540, 800, 500, 500, 0.4, "#ff4a4a", "r") + refHand(540, lerp(1500, 1050, up), 1.3, true);
    return c.open + s + c.close + clock(880, 1420, 1.0, Math.min(52, 38 + lt * 0.35), clamp(l / 6)) + (l >= kR + 6 ? board("RED · UNDER A MINUTE", l - kR - 6, 1700, "#ff8a8a") : ""); }
  const k = l - kW, c = camBlock(k, kE - kW, [{ s0: 1.0, s1: 1.15 }], 540, 950);
  return c.open + bg("bgW", "#6a1424", "#16030a") + mClose(l, { tears: 0.9, mouth: "wobble", brow: -0.9, look: [0, 8], armR: [70, 150], handR: "open" }) + c.close + SHADE(700, 0.4); }

const S = { side: q(SEG[1][0]) - 2, on: q(SEG[2][0]) - 2, grab: q(SEG[3][0]) - 2, arm: q(SEG[4][0]) - 2, duel: q(SEG[5][0]) - 2, red: q(SEG[6][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("WHY DID MESSI", 99, { size: 120, y: 320, maxW: 900 }) + textStatic("CRY?", 0, { size: 120, y: 320 + 118, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.side) { sc = shHook(f, S.side); tx = title(); }
  else if (f < S.on) sc = shSide(f - S.side, S.on - S.side);
  else if (f < S.grab) sc = shOn(f - S.on, S.grab - S.on);
  else if (f < S.arm) sc = shGrab(f - S.grab, S.arm - S.grab);
  else if (f < S.duel) sc = shArm(f - S.arm, S.duel - S.arm);
  else if (f < S.red) sc = shDuel(f - S.duel, S.red - S.duel);
  else sc = shRed(f - S.red, N - S.red);
  if (f >= S.side && f < S.red) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.red) { const l = f - S.red, kE = N - S.red - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[6].toUpperCase(), 0, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
