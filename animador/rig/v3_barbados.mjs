// Football Mythos · #96 "Barbados Scored on Themselves. On Purpose. Why?" — ~35 s (loop) · historia-engracada-real
// Copa do Caribe 1994: gol de ouro valia 2; Sealey fez gol contra de propósito aos 87' (2–2), Barbados defendeu os dois gols e venceu 4–2 na prorrogação.
// Ponte megastar: França de Zidane venceu a Euro 2000 com gol de ouro (o gol foi do Trezeguet; a narração não atribui a Zidane). Sem escudos. v1 (21/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Why did Barbados score on themselves… on purpose?", "You know golden goals: Zidane's France won Euro 2000 with one.", "Six years earlier, 1994.", "Barbados must beat Grenada by two goals.", "Barbados lead 2–0. Then Grenada score. 2–1.", "Grenada are going through.", "So, 87th minute… defender Terry Sealey shoots into his own net. 2–2.", "Grenada attack BOTH nets. Barbados defend both ends.", "Smarter: Zidane's golden-goal France… or Barbados' own goal?", "The secret? In that tournament, a golden goal counted as TWO.", "Barbados won 4–2."];
export const PLAN = [[0.08, 3.41], [3.67, 7.74], [8.0, 9.7], [9.96, 12.53], [12.79, 15.41], [15.67, 16.79], [17.35, 21.82], [22.08, 25.34], [25.6, 29.05], [29.31, 32.19], [32.75, 33.95]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).barbados, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).barbados; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.1 * 24);
const T = { then: 14.12, defender: 18.56, shoots: 19.78, net: 20.78, barb: 23.9 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[9][0]), silence: [q(T.shoots) + 4, q(T.net) - 1] };
export const FREEZE = [];
export const HOLDS = [[q(QB) + 6, N - 4]];
export let DOODLE = 0;
const C = castL1Plain("p96_barbados");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 1, 3, 4, 2, 0, 9, 3, 0, 4, 1];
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

const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="6"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
const goldBall = (x, y, r) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f2c40c" stroke="#8a6a08" stroke-width="${f2(r * 0.12)}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#b88a08"/><circle cx="${f2(x - r * 0.4)}" cy="${f2(y - r * 0.45)}" r="${f2(r * 0.18)}" fill="#fff4b0" fill-opacity="0.8"/>`;
const BLUE = "#1a4ab8", GRD = "#c81e2a";
// gol de frente com rede
function goal(x, y, s, shake = 0) { let n = ""; for (let i = -280; i <= 280; i += 40) n += `<line x1="${x + i * s}" y1="${y - 280 * s}" x2="${x + (i + shake * Math.sin(i)) * s * 0.9}" y2="${y}" stroke="#f4f4f0" stroke-width="${2 * s}" stroke-opacity="0.5"/>`;
  for (let j = 0; j <= 280; j += 40) n += `<line x1="${x - 280 * s}" y1="${y - j * s}" x2="${x + 280 * s}" y2="${y - j * s + shake * 4}" stroke="#f4f4f0" stroke-width="${2 * s}" stroke-opacity="0.5"/>`;
  return n + `<path d="M${x - 300 * s},${y} L${x - 300 * s},${y - 300 * s} L${x + 300 * s},${y - 300 * s} L${x + 300 * s},${y}" stroke="#f4f4f0" stroke-width="${18 * s}" fill="none"/>`; }
const pitchBg = (id) => bg(id, "#1a6a9a", "#041a2e") + crowd(-20, 560, 1120, 520, ["#1a4ab8", "#c81e2a", "#f2c40c", "#f4f4f0", "#2a2420"], 50, FR, 0.5, 10, 24) + `<rect y="1080" width="1080" height="840" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1120 + i * 160}" width="1080" height="80" fill="#33994a"/>`).join("");
// placar de madeira antigo
function board(l, top, a, b, sub, hl = -1) { const u = BZ.out(clamp(l / 8));
  return `<g transform="translate(540 1000) scale(${f2(0.9 + 0.1 * u)})"><rect x="-440" y="-330" width="880" height="660" rx="24" fill="#6a4020" stroke="#2a1608" stroke-width="16"/><rect x="-400" y="-290" width="800" height="120" fill="#2a1608"/><text y="-205" font-family="Barlow Condensed" font-weight="800" font-size="88" text-anchor="middle" fill="#f2e2b0">${top}</text>` +
    `<rect x="-400" y="-140" width="380" height="110" fill="${BLUE}"/><rect x="20" y="-140" width="380" height="110" fill="${GRD}"/><text x="-210" y="-62" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#f4f4f0">BARBADOS</text><text x="210" y="-62" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#f4f4f0">GRENADA</text>` +
    `<rect x="-330" y="-10" width="240" height="220" rx="12" fill="#14161c"/><rect x="90" y="-10" width="240" height="220" rx="12" fill="#14161c"/><text x="-210" y="170" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="${hl === 0 ? YEL : "#f4f4f0"}">${a}</text><text x="210" y="170" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="${hl === 1 ? YEL : "#f4f4f0"}">${b}</text>` +
    (sub ? `<text y="290" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="64" text-anchor="middle" fill="${YEL}">${sub}</text>` : "") + `</g>`; }

// ---------- 0 · gancho = capa: Zidane ergue a bola dourada (esq.) × zagueiro de Barbados piscando "shhh" (dir., ~60%) chuta para o próprio gol ----------
function shHook(l, len, o = {}) { const end = !!o.end, up = end ? 1 : BZ.out(clamp(l / 12)), wink = end ? 1 : l >= 12 && l < 24 ? 1 : l >= 24 ? 0.5 : 0, kick = end ? 1 : clamp((l - 24) / 12), roll = end ? 0 : clamp((l - 36) / 30);
  const c = !end && l >= 40 ? camBlock(l - 40, len - 40, [{ s0: 1.55, s1: 1.7 }], 820, 1380) : camBlock(l, end ? len : 40, [{ s0: 1.0, s1: end ? 1.02 : 1.06 }], 600, 1050);
  let s = bg("bgH", "#f2c40c", "#a06a04") + glow(540, 900, 600, 600, 0.4, "#fff4c0", "h");
  s += goal(870, 1500, 0.55, roll * 6) + (roll > 0 ? ball(lerp(700, 870, roll), lerp(1640, 1420, roll), 24) : "");
  s += whoV("front", { armL: [6, -100], armR: [lerp(6, 150, up), lerp(-100, -20, up)], handR: "open", face: { mouth: "grin", brow: 0.6, look: [6, -6] } }, C.zid, 190, 1920, 1.2) + goldBall(lerp(220, 300, up), lerp(1500, 680, up), 70);
  s += face(C.seal, { mouth: "press", brow: 0.7, eyes: wink >= 1 ? "closed" : undefined, look: [-8, 0] }, l, { s: 2.6, hy: 820, cx: 760, rot: -4 });
  if (!end && l >= 12) s += `<g transform="translate(560 960) scale(${f2(BZ.out(clamp((l - 12) / 6)))})"><rect x="-90" y="-50" width="180" height="90" rx="40" fill="#f4f4f0" stroke="#14161c" stroke-width="6"/><text y="18" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#14161c">SHHH</text></g>`;
  if (!end && kick > 0 && kick < 1) s += ball(lerp(560, 700, kick), lerp(1880, 1640, kick), 30);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · gol de ouro: bola dourada na rede, azul comemora → Zidane com a bola dourada ----------
function shGolden(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300), u = BZ.in(clamp(l / 14));
    let s = pitchBg("bgG") + goal(540, 1500, 1.2, u >= 1 ? 8 * Math.sin(l * 0.5) : 0) + goldBall(lerp(200, 540, u), lerp(1850, 1300, u), 50);
    if (u >= 1) s += whoV("front", { armL: [150, -20], armR: [150, -20], face: { mouth: "shout", brow: 0.8, eyes: "happy" } }, C.zid, 300, 1900, 1.1);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("GOLDEN GOAL", l - 6, 1720, YEL); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  let s = bg("bgG2", "#1a4ab8", "#040e30") + glow(540, 900, 520, 520, 0.5, "#ffe27a", "g") + face(C.zid, { mouth: "grin", brow: 0.5, look: [0, -8] }, l, { s: 3.0, hy: 780, armR: [150, -20], handR: "open" }) + goldBall(800, 600 + 10 * Math.sin(l * 0.2), 90);
  return c.open + s + dust(l, 12, "#ffe8a0") + c.close + SHADE(720, 0.4) + tag("EURO 2000", k - 3, 1720, YEL); }

// ---------- 2–3 · 1994: placar de madeira; Barbados precisa vencer por 2 ----------
function shBoard94(l, len) { const c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1000);
  return c.open + bg("bgB", "#3a9a4a", "#06200c") + board(l, "1994 · CARIBBEAN CUP", "0", "0", "") + c.close + SHADE(720, 0.4) + tag("6 YEARS EARLIER", l - 3, 1720, "#9adfff"); }
function shNeed(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.06 }], 540, 1400);
    let s = pitchBg("bgN") + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.8, look: [10, 0] } }, C.b2, 280, 1880, 1.2) + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.7, look: [-10, 0] } }, C.g1, 800, 1880, 1.2);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("BARBADOS × GRENADA", l - 3, 1720, "#9adfff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.25, s1: 1.32 }], 540, 1050);
  return c.open + bg("bgN2", "#3a9a4a", "#06200c") + board(k + 10, "BARBADOS NEED", "+2", "", "WIN BY 2 GOALS", 0) + c.close + SHADE(720, 0.4); }

// ---------- 4–5 · 2–0 → Granada marca 2–1 → Granada passaria ----------
function shScore(l, len, kG) {
  if (l < kG) { const c = camBlock(l, kG, [{ s0: 1.0, s1: 1.06 }], 540, 1000);
    return c.open + bg("bgS", "#3a9a4a", "#06200c") + board(l, "SECOND HALF", "2", "0", "BARBADOS LEAD", 0) + c.close + SHADE(720, 0.4); }
  const k = l - kG, c = camBlock(k, len - kG, [{ s0: 1.0, s1: 1.1 }], 540, 1350);
  let s = pitchBg("bgS2") + goal(540, 1300, 0.9, 8 * Math.sin(k * 0.6) * clamp(1 - k / 30)) + ball(540, 1180, 30);
  s += whoV("front", { armL: [150, -20], armR: [150, -20], face: { mouth: "shout", eyes: "happy", brow: 0.8 } }, C.g1, 250, 1900, 1.15) + whoV("front", { armL: [150, -20], armR: [150, -20], face: { mouth: "shout", eyes: "happy" } }, C.g2, 840, 1900, 1.1);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("2–1", k - 2, 1720, "#ff8a8a"); }
function shThrough(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1100);
  let s = pitchBg("bgT") + face(C.b2, { mouth: "o", brow: 1.0, look: [0, -6] }, l, { s: 2.8, hy: 760, armL: [150, -20], armR: [150, -20], handL: "open", handR: "open" });
  return c.open + s + c.close + SHADE(720, 0.4) + tag("GRENADA GOING THROUGH", l - 2, 1720, "#ff8a8a"); }

// ---------- 6 · minuto 87: troca de passes com o goleiro → close do pé → chute no próprio gol → 2–2 (freeze) ----------
function shOwn(l, len, kP, kS, kN) {
  if (l < kP) { const c = camBlock(l, kP, [{ s0: 1.1, s1: 1.0 }], 540, 1000);
    return c.open + bg("bgO", "#2a2d34", "#06080e") + `<g transform="translate(540 1000)"><rect x="-300" y="-160" width="600" height="320" rx="24" fill="#14161c" stroke="${YEL}" stroke-width="8"/><text y="70" font-family="Barlow Condensed" font-weight="800" font-size="220" text-anchor="middle" fill="${YEL}">87'</text></g>` + c.close + SHADE(720, 0.4); }
  if (l < kS) { const k = l - kP, ln = kS - kP, c = camBlock(k, ln, [{ s0: 1.0, s1: 1.06 }], 540, 1450), u = (k / 14) % 2, bx = u < 1 ? lerp(380, 760, BZ.io(u)) : lerp(760, 380, BZ.io(u - 1));
    let s = pitchBg("bgO2") + goal(860, 1500, 0.7) + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.6, look: [10, 2] } }, C.seal, 340, 1890, 1.15) + whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "press", brow: 0.5, look: [-10, 2] } }, C.gk, 790, 1890, 1.1) + ball(bx, 1860, 28);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("SEALEY ↔ KEEPER", k - 2, 1720, "#9adfff"); }
  const k = l - kS, ln = len - kS, u = BZ.in(clamp((l - (kN - 10)) / 10)), net = l >= kN, c = camBlock(k, ln, [{ s0: net ? 1.12 : 1.0, s1: net ? 1.12 : 1.06 }], 540, 1250);
  let s = pitchBg("bgO3") + goal(540, 1400, 1.2, net ? 10 * Math.sin(l * 0.6) * clamp(1 - (l - kN) / 20) : 0) + ball(lerp(540, 540, u), lerp(1850, 1250, u), lerp(60, 36, u));
  if (net) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.35 * clamp(1 - (l - kN) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.4) + (net ? tag("OWN GOAL · 2–2", l - kN, 1720, YEL) : ""); }

// ---------- 7 · os dois gols: vista de cima, Granada ataca os dois, Barbados defende os dois ----------
function topPitch(l, side) { let s = `<rect width="1080" height="1920" fill="#2a8a3a"/>` + Array.from({ length: 8 }, (_, i) => `<rect y="${i * 240}" width="1080" height="120" fill="#33994a"/>`).join("") +
  `<rect x="80" y="160" width="920" height="1600" fill="none" stroke="#f4f4f0" stroke-width="8"/><line x1="80" y1="960" x2="1000" y2="960" stroke="#f4f4f0" stroke-width="8"/><circle cx="540" cy="960" r="130" fill="none" stroke="#f4f4f0" stroke-width="8"/>` +
  `<rect x="380" y="130" width="320" height="40" fill="#f4f4f0"/><rect x="380" y="1750" width="320" height="40" fill="#f4f4f0"/>`;
  for (let i = 0; i < 6; i++) { const R = rng(40 + i), tgt = i % 2 ? 230 : 1690, y = lerp(960, tgt, clamp(l / 30 + R() * 0.2)), x = 300 + R() * 480 + 30 * Math.sin(l * 0.2 + i);
    s += `<circle cx="${f2(x)}" cy="${f2(side ? y : 960 + (y - 960) * 0.8)}" r="30" fill="${side ? GRD : BLUE}" stroke="#f4f4f0" stroke-width="6"/>`; }
  for (let i = 0; i < 6; i++) { const R = rng(80 + i), tgt = i % 2 ? 260 : 1660, y = lerp(900, tgt, clamp(l / 26 + R() * 0.2)), x = 320 + R() * 440 + 30 * Math.cos(l * 0.2 + i);
    s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="30" fill="${side ? BLUE : GRD}" stroke="#f4f4f0" stroke-width="6"/>`; }
  return s + `<path d="M540,900 L540,300 M520,330 L540,290 L560,330 M540,1020 L540,1620 M520,1590 L540,1630 L560,1590" stroke="${YEL}" stroke-width="12" fill="none" stroke-linecap="round" stroke-opacity="0.85"/>`; }
function shBoth(l, len, kB) { const sd = l >= kB, k = sd ? l - kB : l, c = camBlock(k, sd ? len - kB : kB, [{ s0: sd ? 1.6 : 1.0, s1: sd ? 1.7 : 1.05 }], 540, sd ? 1500 : 960);
  return c.open + topPitch(k, !sd) + (sd ? `<rect width="1080" height="1920" fill="#0a1a5a" fill-opacity="0.45"/>` : `<rect width="1080" height="1920" fill="#c81e2a" fill-opacity="0.12"/>`) + c.close + SHADE(720, 0.35) + tag(sd ? "BARBADOS DEFEND BOTH" : "GRENADA ATTACK BOTH", k - 2, 1720, sd ? "#9adfff" : "#ff8a8a"); }

// ---------- 8 · duelo: Zidane com a bola dourada × zagueiro de Barbados ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, k = sw ? l - kc : l, c = camBlock(k, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.05 }], sw ? 810 : 540, sw ? 1150 : 1100);
  let s = `<rect width="540" height="1920" fill="#f2c40c"/><rect x="540" width="540" height="1920" fill="#1a4ab8"/>` + glow(270, 1000, 320, 520, 0.4, "#fff4c0", "l") + glow(810, 1000, 320, 520, 0.35, "#9adfff", "r");
  s += whoV("front", { armL: [6, -100], armR: [150, -20], handR: "open", face: { mouth: "grin", brow: 0.6 } }, C.zid, 270, 1900, 1.1) + goldBall(330, 900, 54);
  s += whoV("front", { armL: [60, 120], armR: [6, -100], handL: "point", face: { mouth: "press", brow: 0.7, eyes: "closed" } }, C.seal, 810, 1900, 1.1);
  s += `<rect x="532" width="16" height="1920" fill="#f4f4f0"/><circle cx="540" cy="1260" r="86" fill="#14161c" stroke="#f4f4f0" stroke-width="8"/><text x="540" y="1290" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="84" text-anchor="middle" fill="${YEL}">VS</text>`;
  return c.open + s + c.close + SHADE(720, 0.45) + tag("ZIDANE OR BARBADOS?", l - 6, 1730, YEL); }

// ---------- 9 · o segredo: o gol de ouro valia DOIS (a bola dourada se duplica) ----------
function shSecret(l, len) { const k0 = Math.round(len * 0.55), c = l >= k0 ? camBlock(l - k0, len - k0, [{ s0: 1.3, s1: 1.38 }], 540, 1150) : camBlock(l, k0, [{ s0: 1.0, s1: 1.06 }], 540, 1000), sp = BZ.out(clamp((l - k0) / 10));
  const bob = 18 * Math.sin(l * 0.25), sc1 = 1 + 0.06 * Math.sin(l * 0.3);
  let s = (l >= k0 ? bg("bgX2", "#2a5ad8", "#040e3a") : bg("bgX", "#c8901a", "#3a1e04")) + glow(540, 1000, 600, 600, 0.5, "#ffe27a", "x") + goldBall(540 - 200 * sp, 1000 + bob, 150 * sc1) + (sp > 0 ? goldBall(540 + 200 * sp, 1000, 150 * sp) : "");
  s += `<text x="540" y="1400" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="160" text-anchor="middle" fill="#f4f4f0" fill-opacity="${f2(sp)}">= 2 GOALS</text>`;
  return c.open + s + dust(l, 12, "#ffe8a0") + c.close + SHADE(720, 0.4); }

// ---------- 10 · 4–2 → volta ao quadro 0 (loop) ----------
function shFinal(l, len) { const kE = Math.round(len * 0.55);
  if (l < kE) { const c = camBlock(l, kE, [{ s0: 1.0, s1: 1.06 }], 540, 1000); return c.open + bg("bgF", "#3a9a4a", "#06200c") + board(l, "EXTRA TIME", "4", "2", "BARBADOS WIN", 0) + c.close + SHADE(720, 0.4); }
  return shHook(l - kE, len - kE, { end: true }); }

const S = { gol: q(SEG[1][0]) - 2, y94: q(SEG[2][0]) - 2, need: q(SEG[3][0]) - 2, sc: q(SEG[4][0]) - 2, thr: q(SEG[5][0]) - 2, own: q(SEG[6][0]) - 2, both: q(SEG[7][0]) - 2, duel: q(SEG[8][0]) - 2, sec: q(SEG[9][0]) - 2, fin: q(SEG[10][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.gol) { sc = shHook(f, S.gol); tx = textStatic("WHY THE", 99, { size: 120, y: 300, maxW: 900 }) + textStatic("OWN GOAL?", 0, { size: 120, y: 300 + 116, maxW: 900 }).replace(/#b8f135/gi, "#1a4ab8"); }
  else if (f < S.y94) sc = shGolden(f - S.gol, S.y94 - S.gol);
  else if (f < S.need) sc = shBoard94(f - S.y94, S.need - S.y94);
  else if (f < S.sc) sc = shNeed(f - S.need, S.sc - S.need);
  else if (f < S.thr) sc = shScore(f - S.sc, S.thr - S.sc, q(T.then) - S.sc);
  else if (f < S.own) sc = shThrough(f - S.thr, S.own - S.thr);
  else if (f < S.both) sc = shOwn(f - S.own, S.both - S.own, q(T.defender) - S.own, q(T.shoots) - 6 - S.own, q(T.net) - S.own);
  else if (f < S.duel) sc = shBoth(f - S.both, S.duel - S.both, q(T.barb) - S.both);
  else if (f < S.sec) sc = shDuel(f - S.duel, S.sec - S.duel);
  else if (f < S.fin) sc = shSecret(f - S.sec, S.fin - S.sec);
  else sc = shFinal(f - S.fin, N - S.fin);
  if (f >= S.gol && f < S.fin) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.fin) tx += text("BARBADOS WON 4–2.", 2, f - S.fin, { size: 110, y: 330, maxW: 900, style: "blur", stagger: 1 });
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.12"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
