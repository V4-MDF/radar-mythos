// Football Mythos · #144 "5 Football Rules You Won't Believe Are Real 🤯" — LEVE (~27 s, loop) · lista de regras (contagem regressiva).
// Regras (IFAB): gol direto de lateral não vale (tiro de meta); lateral no próprio gol = escanteio; não há impedimento em lateral;
// goleiro arremessando com a mão direto no gol adversário = tiro de meta; gol direto do pontapé inicial vale desde 1997.
// Camisas lisas, sem escudo. v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Even Messi can't score this goal. Five real rules.", "Five. Throw it straight into the net? No goal. Just a goal kick.", "Four. Throw it into your OWN net? Corner kick.", "Three. You can't be offside from a throw-in.", "Two. Goalkeeper throws it the length of the pitch, into the net? Goal kick.", "And number one: you CAN score straight from kick-off. It was banned until 1997.", "Which one did you know? Did we miss one? Even Messi can't score from a throw-in."];
export const PLAN = [[0.06, 3.64], [3.94, 7.14], [7.44, 9.8], [10.1, 12.4], [12.7, 16.28], [16.58, 21.36], [22.11, 25.85]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).rules5, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).rules5; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.2 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[5][0]), silence: [q(SEG[4][1]) + 2, q(SEG[5][0]) - 2], T: {} };
export const FREEZE = [];
export const HOLDS = [[q(SEG[6][0]) - 32, q(SEG[6][0]) - 3]];
export let DOODLE = 0;
const C = castL1Plain("p144_rules");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 7, 5, 4, 1, 4, 99];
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
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#75aadb", "#f4f4f0", "#d8263a", "#14161c"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
// selo do número da regra (canto esquerdo)
const num = (n, l, col = YEL) => { const u = BZ.out(clamp(l / 6)); return `<g transform="translate(170 650) scale(${f2(0.6 + 0.4 * u)}) rotate(-8)" opacity="${f2(clamp(l / 3))}"><circle r="110" fill="#0b0d14" stroke="${col}" stroke-width="10"/><text y="52" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="${col}">#${n}</text></g>`; };
const GX = 540, GY = 820;
function goalNet(bulge = 0) { let s = `<g transform="translate(${GX} ${GY})"><rect x="-330" y="-150" width="660" height="300" fill="#0c1a10" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${-330 + i * 55},-150 Q${-330 + i * 55},${f2(-10 + 40 * bulge)} ${-330 + i * 55},150" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  return s + `<path d="M-340,160 L-340,-160 L340,-160 L340,160" stroke="#f4f4f0" stroke-width="22" fill="none"/></g>`; }
const refPoint = (l, x, y, s, dir = 1, M = C.ref) => whoV("front", dir > 0 ? { armL: [20, 10], armR: [90, 0], handR: "point", face: { mouth: "press", brow: 0.6 } } : { armL: [90, 0], armR: [20, 10], handL: "point", face: { mouth: "press", brow: 0.6 } }, M, x, y, s);
const messiUp = (l, x, y, s, f = {}) => whoV("front", { armL: [168, 4], armR: [168, 4], handL: "open", handR: "open", face: { mouth: f.mouth ?? "o", brow: f.brow ?? 0.9, look: f.look ?? [0, 0] } }, C.me, x, y, s);

// ---------- 0 · gancho = capa: Messi com a bola acima da cabeça (lateral), cara de espanto ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  if (!end && l >= 50) { const k = l - 50, c = camBlock(k, len - 50, [{ s0: 2.0, s1: 2.15 }], 540, 1080); return c.open + bg("bgH", "#1f5a2a", "#04140a") + messiUp(l, 540, 2260, 1.55, { look: [0, -4], mouth: "o" }) + ball(540, 720 + 6 * Math.sin(l * 0.3), 78) + c.close + SHADE(700, 0.4); }
  const push = end ? 1.0 + 0.1 * (1 - BZ.io(clamp(l / len))) : b < 2 ? 1.0 + 0.05 * BZ.io(clamp(l / 24)) : b === 2 ? 1.05 + 0.25 * BZ.io(clamp((l - 24) / 10)) : 1.3 - 0.2 * BZ.io(clamp((l - 36) / Math.max(1, len - 36)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, 1000);
  let s = bg("bgH", "#1f5a2a", "#04140a") + `<rect y="1600" width="1080" height="14" fill="#f4f4f0" opacity="0.8"/>` + messiUp(l, 540, 2260, 1.55, { look: b === 1 ? [-8, 0] : [0, -4] }) + ball(540, 720 + 6 * Math.sin(l * 0.3), 78);
  const badge = end ? clamp((len - 2 - l) / 8) : clamp((l - 6) / 6);
  return c.open + s + c.close + SHADE(700, 0.4) + `<g transform="translate(900 1520) rotate(8) scale(${f2(0.7 + 0.3 * BZ.out(badge))})" opacity="${f2(badge)}"><rect x="-150" y="-60" width="300" height="120" rx="20" fill="${YEL}"/><text y="26" font-family="Barlow Condensed" font-weight="800" font-size="72" text-anchor="middle" fill="#0b0d14">#5 → #1</text></g>`; }

// ---------- 1 · #5: lateral direto na rede → tiro de meta ----------
function shFive(l, len) { const kc = Math.round(len * 0.55);
  if (l < kc) { const u = clamp((l - 4) / 16), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = pitch("bgF") + goalNet(u >= 1 ? Math.exp(-(l - 20) / 8) : 0) + messiUp(l, 220, 1900, 0.95) + ball(lerp(220, 600, u), lerp(1060, GY - 20, u) - 300 * Math.sin(Math.PI * u), lerp(30, 18, u));
    return c.open + s + c.close + SHADE(720, 0.35) + num(5, l); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.3, s1: 1.4 }], 540, 1250);
  let s = pitch("bgF2") + refPoint(l, 380, 1900, 1.05, -1) + whoV("front", { armL: [150, 160], armR: [150, 160], handL: "open", handR: "open", face: { mouth: "o", brow: 0.9 } }, C.me, 760, 1900, 1.05);
  return c.open + s + c.close + SHADE(720, 0.35) + num(5, 20) + board("NO GOAL · GOAL KICK", k - 2, 1700, YEL); }

// ---------- 2 · #4: lateral no próprio gol → escanteio ----------
function shFour(l, len) { const kc = Math.round(len * 0.55);
  if (l < kc) { const u = clamp((l - 4) / 16), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = pitch("bgO", ["#2a1a4a", "#5a3a8a"]) + goalNet(u >= 1 ? Math.exp(-(l - 20) / 8) : 0) + whoV("back", { armL: [168, 4], armR: [168, 4] }, C.def, 800, 1900, 0.95) + ball(lerp(800, 480, u), lerp(1060, GY - 20, u) - 280 * Math.sin(Math.PI * u), lerp(30, 18, u));
    return c.open + s + c.close + SHADE(720, 0.35) + num(4, l); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.3, s1: 1.4 }], 540, 1250);
  let s = pitch("bgO2", ["#2a1a4a", "#5a3a8a"]) + refPoint(l, 540, 1900, 1.1, 1) + `<g transform="translate(980 1500)"><rect x="-4" y="-180" width="8" height="200" fill="#f4f4f0"/><path d="M4,-180 L90,-150 L4,-120Z" fill="${YEL}"/></g>`;
  return c.open + s + c.close + SHADE(720, 0.35) + num(4, 20) + board("OWN NET = CORNER", k - 2, 1700, YEL); }

// ---------- 3 · #3: não há impedimento em lateral ----------
function shThree(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12, x0: 30, x1: -30 }], 540, 1300), u = clamp((l - 8) / 16);
  let s = pitch("bgT", ["#3a2a0a", "#8a6a2a"]) + [300, 480, 660].map((x, i) => whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "o", brow: 0.6 } }, C.def, x, 1650, 0.7)).join("");
  s += `<path d="M120,1700 L960,1700" stroke="${YEL}" stroke-width="6" stroke-dasharray="24 18" opacity="0.8"/>` + whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "grin", brow: 0.4 } }, C.att, 540, 1500, 0.55);
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.2 } }, C.lin, 920, 1920, 0.9) + `<g transform="translate(965 1600) rotate(10)"><rect x="-4" y="0" width="8" height="160" fill="#14161c"/><rect x="4" y="100" width="60" height="44" fill="${YEL}"/></g>`;
  s += ball(lerp(120, 540, u), lerp(1900, 1480, u) - 200 * Math.sin(Math.PI * u), 26);
  return c.open + s + c.close + SHADE(720, 0.35) + num(3, l) + board("NO OFFSIDE · THROW-IN", l - 10, 1700, YEL); }

// ---------- 4 · #2: goleiro arremessa com a mão de área a área → tiro de meta ----------
function shTwo(l, len) { const kc = Math.round(len * 0.6);
  if (l < kc) { const u = clamp((l - 6) / 22), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = pitch("bgW", ["#0a2a3a", "#2a6a8a"]) + goalNet(u >= 1 ? Math.exp(-(l - 28) / 8) : 0) + whoV("front", l < 6 ? { armL: [20, 10], armR: [140, 60], handR: "open", face: { mouth: "press", brow: 0.8 } } : { armL: [20, 10], armR: [168, 4], handR: "open", face: { mouth: "shout", brow: 0.8 } }, C.gk, 540, 1920, 1.0) +
      ball(lerp(600, 520, u), lerp(1080, GY - 20, u) - 600 * Math.sin(Math.PI * u), lerp(32, 16, u));
    return c.open + s + c.close + SHADE(720, 0.35) + num(2, l); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.6, s1: 1.7 }], 540, 900);
  return c.open + bg("bgW2", "#1a2a3a", "#04080c") + face(C.ref, { mouth: "press", brow: -0.6, look: [0, 0] }, l, { s: 2.9, hy: 760, rot: 8 * Math.sin(k * 0.6), armL: [6, -100], armR: [6, -100] }) + c.close + SHADE(700, 0.35) + num(2, 20) + board("KEEPER THROW = GOAL KICK", k - 2, 1700, YEL); }

// ---------- 5 · #1: gol direto do pontapé inicial vale (proibido até 1997) → freeze no 1997 ----------
function shOne(l, len) { const kH = len - 30, hold = l >= kH && l < kH + 18, kick = 14;
  if (l >= kick + 30 && l < kH) { const k = l - kick - 30, c = camBlock(k, kH - kick - 30, [{ s0: 1.6, s1: 1.7 }], 540, 860);
    return c.open + pitch("bgK2") + goalNet(Math.exp(-(k + 8) / 8)) + ball(600, GY + 40, 16) + c.close + SHADE(720, 0.35) + num(1, 20, LIME) + board("KICK-OFF GOAL: YES", 20, 1700, LIME); }
  if (l < kH) { const u = clamp((l - kick) / 22), c = camBlock(l, kH, [{ s0: 1.0, s1: 1.12 }], 540, 1300);
    let s = pitch("bgK") + goalNet(u >= 1 ? Math.exp(-(l - kick - 22) / 8) : 0) + `<ellipse cx="540" cy="1700" rx="420" ry="120" stroke="#f4f4f0" stroke-width="8" fill="none"/><circle cx="540" cy="1700" r="10" fill="#f4f4f0"/>`;
    s += whoV("front", l < kick ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, C.me, 480, 1900, 1.05) + ball(lerp(560, 600, u), lerp(1700, GY - 10, u) - 500 * Math.sin(Math.PI * u), lerp(30, 16, u));
    return c.open + s + c.close + SHADE(720, 0.35) + num(1, l, LIME) + (u >= 1 ? board("KICK-OFF GOAL: YES", l - kick - 22, 1700, LIME) : ""); }
  const k = Math.min(l - kH, 4), c = camBlock(l - kH, 30, [{ s0: 1.0, s1: 1.05 }], 540, 1000);
  let s = bg("bgY", "#2a3a1a", "#060a04") + `<g transform="translate(540 1050) scale(${f2(0.7 + 0.3 * BZ.out(clamp(k / 4)))})"><text y="80" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="300" text-anchor="middle" fill="${YEL}" stroke="#0b0d14" stroke-width="12" paint-order="stroke">1997</text></g>`;
  return c.open + s + c.close + board("BANNED UNTIL 1997", 20, 1700, YEL); }

// ---------- 6 · qual você sabia? → volta ao Messi do quadro 0 ----------
function shOut(l, len) { const kE = len - 28; if (l >= kE) return shHook(l - kE, 28, { end: true });
  const kc = Math.round(kE * 0.5), cl = l >= kc, c = cl ? camBlock(l - kc, kE - kc, [{ s0: 1.5, s1: 1.4 }], 540, 1000) : camBlock(l, kc, [{ s0: 1.12, s1: 1.0 }], 540, 1000);
  let s = bg("bgQ", "#1f5a2a", "#04140a") + `<rect y="1600" width="1080" height="14" fill="#f4f4f0" opacity="0.8"/>` + messiUp(l, 540, 2260, 1.55, { mouth: "smile", brow: 0.6, look: [0, -4] }) + ball(540, 720 + 6 * Math.sin(l * 0.3), 78);
  const row = [5, 4, 3, 2, 1].map((n, i) => { const u = BZ.out(clamp((l - i * 4) / 6)); return `<g transform="translate(${180 + i * 180} 1480) scale(${f2(0.5 + 0.5 * u)})" opacity="${f2(u)}"><circle r="74" fill="#0b0d14" stroke="${n === 1 ? LIME : YEL}" stroke-width="8"/><text y="36" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="100" text-anchor="middle" fill="${n === 1 ? LIME : YEL}">#${n}</text></g>`; }).join("");
  return c.open + s + c.close + SHADE(700, 0.35) + row + board("DID WE MISS ONE?", l - 10, 1700, YEL); }

const S = { five: q(SEG[1][0]) - 2, four: q(SEG[2][0]) - 2, three: q(SEG[3][0]) - 2, two: q(SEG[4][0]) - 2, one: q(SEG[5][0]) - 2, out: q(SEG[6][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("RULES YOU WON'T", 99, { size: 120, y: 320, maxW: 900 }) + textStatic("BELIEVE", 0, { size: 120, y: 320 + 118, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.five) { sc = shHook(f, S.five); tx = title(); }
  else if (f < S.four) sc = shFive(f - S.five, S.four - S.five);
  else if (f < S.three) sc = shFour(f - S.four, S.three - S.four);
  else if (f < S.two) sc = shThree(f - S.three, S.two - S.three);
  else if (f < S.one) sc = shTwo(f - S.two, S.one - S.two);
  else if (f < S.out) sc = shOne(f - S.one, S.out - S.one);
  else sc = shOut(f - S.out, N - S.out);
  if (f >= S.five && f < S.out) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.out) { const l = f - S.out, kE = N - S.out - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[6].toUpperCase(), 99, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
