// Football Mythos · #89 "Haaland's Hat-Trick Started With a Literal Hat" — LEVE (~24 s, loop) · série Why Football Has… #6
// Sheffield, 1858: H. H. Stephenson derruba 3 wickets em 3 bolas; a plateia faz uma coleta e compra um chapéu. Narração não diz "first ever".
// Haaland de celeste liso com o 9, Ronaldo de vermelho liso com o 7, sem escudos. v1 (20/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Why is Haaland's hat-trick named after a hat?", "The answer isn't even football. It's cricket.", "Sheffield, England, 1858.", "Bowler H. H. Stephenson steps up.", "Three balls. Three wickets. In a row.", "But that's not the strange part…", "Haaland or Ronaldo: who'd you give the prize to?", "The crowd passed round a collection… and bought him a hat.", "A hat-trick."];
export const PLAN = [[0.08, 3.24], [3.54, 5.68], [5.98, 8.52], [8.82, 11.12], [11.42, 13.55], [13.85, 15.25], [15.55, 18.11], [18.41, 21.55], [22.3, 22.82]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).hattrick, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).hattrick; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.0 * 24);
const T = { cricket: 5.35, w1: 11.38, w2: 12.27, w3: 13.12, collection: 19.8, hat: 21.24 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T.hat), silence: [q(T.hat) - 12, q(T.hat) - 1] };
export const FREEZE = [];
export const HOLDS = [[q(SEG[7][1]) + 2, q(QA) - 2], [q(QB) + 4, N - 4]];
export let DOODLE = 0;
const C = castL1Plain("p89_hattrick");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", YEL = "#f2c40c", RED = "#d8263a";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 5, 0, 1, 0, 4, 0, 8, 99];
function caption(f) { if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) { const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 74, x: 130, y: 320, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 }); }
  return ""; }
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="540" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1660, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="${LIME}" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540;
  return whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }); }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const bg = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
// cartola vitoriana preta
const topHat = (x, y, s, r) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)}) scale(${f2(s)})"><ellipse cx="0" cy="0" rx="190" ry="42" fill="#14161c" stroke="#000" stroke-width="8"/><path d="M-120,0 L-110,-250 Q0,-270 110,-250 L120,0 Q0,24 -120,0Z" fill="#1e2128" stroke="#000" stroke-width="8"/><path d="M-116,-40 Q0,-20 116,-40 L114,-80 Q0,-60 -114,-80Z" fill="${RED}"/><path d="M-80,-230 L-74,-60" stroke="#4a4f5a" stroke-width="12" stroke-linecap="round" stroke-opacity="0.7"/></g>`;
const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="6"/><path d="M${f2(x - 12)},${f2(y - 10)} l12,-8 l12,8 l-5,14 l-14,0Z" fill="#111"/>`;
const cball = (x, y, r = 30) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#b8241c" stroke="#5a0a06" stroke-width="5"/><path d="M${f2(x - r)},${f2(y)} Q${f2(x)},${f2(y - 8)} ${f2(x + r)},${f2(y)}" stroke="#f4e8c8" stroke-width="4" fill="none" stroke-dasharray="5 5"/>`;
// wicket: 3 estacas + 2 bails; fall 0..1 derruba
function wicket(x, y, s, fall) { const u = BZ.out(clamp(fall)); let st = "";
  [-34, 0, 34].forEach((dx, i) => { const r = u * (i === 1 ? -18 : i === 0 ? -30 : 26); st += `<g transform="translate(${dx} 0) rotate(${f2(r)})"><rect x="-9" y="-300" width="18" height="300" rx="6" fill="#e8d8b0" stroke="#7a5a2a" stroke-width="4"/></g>`; });
  const b = (dx, i) => `<rect x="${f2(dx - 26 + u * (i ? 120 : -140))}" y="${f2(-312 - u * 220 + u * u * 160)}" width="52" height="12" rx="5" fill="#e8d8b0" stroke="#7a5a2a" stroke-width="3" transform="rotate(${f2(u * (i ? 110 : -130))} ${f2(dx + u * (i ? 120 : -140))} ${f2(-306 - u * 120)})"/>`;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${s})">${st}${b(-17, 0)}${b(17, 1)}</g>`; }
const sepia = (op = 0.28) => `<rect width="1080" height="1920" fill="#c0601a" fill-opacity="${f2(op * 0.8)}"/>`;
const field = (id) => bg(id, "#d8a85a", "#7a4a1a") + `<path d="M0,900 Q300,840 600,880 T1080,860 L1080,1100 L0,1100Z" fill="#6a7a3a"/>` + crowd(-20, 760, 1120, 220, ["#3a2d24", "#5a4a3a", "#e8dcc0", "#2a2420"], 40, FR, 0.4, 8, 18) + `<rect y="1000" width="1080" height="920" fill="#5a8a2a"/><rect x="380" y="1000" width="320" height="920" fill="#b8903a"/><rect width="1080" height="1920" fill="#1a0e04" fill-opacity="0.18"/>`;

// ---------- 0 · gancho = capa: Haaland gritando, bola sob o braço; cartola cai (0,5 s) → pousa torta (1 s) → olha pra cima confuso (1,5 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end, drop = end ? clamp((l - 0) / 12) : clamp((l - 12) / 12), land = drop >= 1;
  const hy = 760, hatY = lerp(end ? -300 : 470, hy - 170, BZ.in(drop)), sq = land ? Math.max(0, Math.sin(Math.PI * clamp((l - (end ? 12 : 24)) / 12))) : 0;
  if (!end && l >= 26) { const k = l - 26, cf = l >= 36, cc = camBlock(k, len - 26, [{ s0: 1.3, s1: 1.42 }], 560, 820);
    let s2 = bg("bgH2", "#0e4a5a", "#021216") + glow(540, 900, 560, 520, 0.4, "#7ae0ff", "h2") + face(C.haa, { mouth: cf ? "o" : "press", brow: 1.0, look: cf ? [0, -12] : [0, 0] }, l, { s: 3.2, hy: 760, armL: [20, 70], handL: "fist", rot: -4 + (cf ? 7 * Math.sin((l - 36) * 0.22) : 0) });
    s2 += topHat(560 + (cf ? 14 * Math.sin((l - 36) * 0.22) : 0), 590, 1.05, -12 + (cf ? 7 * Math.sin((l - 36) * 0.22) : 0));
    return cc.open + s2 + dust(l, 10) + cc.close + SHADE(700, 0.4); }
  const confused = !end && l >= 36, push = end ? 1.04 : confused ? 1.08 + 0.1 * BZ.io(clamp((l - 36) / 30)) : 1.0 + 0.06 * clamp(l / 36), c = camBlock(l, len, [{ s0: push, s1: push + 0.02 }], 540, confused ? 900 : 1000);
  let s = bg("bgH", "#0e4a5a", "#021216") + glow(540, 900, 560, 520, 0.4, "#7ae0ff", "h");
  s += face(C.haa, { mouth: confused ? "o" : land ? "press" : "shout", brow: 1.0, look: confused ? [0, -12] : [0, 0] }, l, { s: 3.2, hy, armL: [20, 70], handL: "fist", rot: land ? (confused ? -4 + 7 * Math.sin((l - 36) * 0.22) : -4) : 0 }) + ball(250, 1600, 90);
  s += `<g transform="translate(540 ${f2(hatY + 40)}) scale(${f2(1 + 0.08 * sq)} ${f2(1 - 0.08 * sq)}) translate(-540 ${f2(-(hatY + 40))})">` + topHat(560 + (confused ? 14 * Math.sin((l - 36) * 0.22) : 0), hatY, 1.05, land ? -12 + (confused ? 7 * Math.sin((l - 36) * 0.22) : 0) : -12 + 30 * (1 - drop)) + `</g>`;
  return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.4); }

// ---------- 1 · "not even football": cartola sai voando → pousa num campo de críquete vitoriano (sépia) ----------
function shCricket(l, len, kC) {
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.05, s1: 1.0 }], 540, 1000), u = BZ.io(clamp(l / kC));
    let s = bg("bgF", "#1a7a3a", "#04200c") + `<rect y="1200" width="1080" height="720" fill="#2a8a3a"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${1240 + i * 120}" width="1080" height="56" fill="#33994a"/>`).join("");
    s += ball(540, 1500, 60) + `<path d="M${f2(400 + 400 * u)},700 l-200,40" stroke="#fff" stroke-width="10" stroke-opacity="0.4"/>` + topHat(lerp(200, 980, u), lerp(1100, 500, u), 0.7, 360 * u);
    s += `<g transform="translate(540 1500)"><path d="M-260,-260 L260,260 M260,-260 L-260,260" stroke="${RED}" stroke-width="${f2(50 * clamp((l - 10) / 6))}" stroke-linecap="round"/></g>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("NOT FOOTBALL", l - 3, 1720, "#ff8a8a"); }
  const k = l - kC, c = camBlock(k, len - kC, [{ s0: 1.1, s1: 1.0 }], 540, 1300), u = BZ.out(clamp(k / 10));
  let s = field("bgC") + wicket(540, 1500, 1.2, 0) + topHat(lerp(900, 640, u), lerp(700, 1110, u), 0.7, lerp(80, -8, u)) + sepia();
  return c.open + s + c.close + SHADE(700, 0.4) + tag("CRICKET", k - 2, 1720, YEL); }

// ---------- 2 · Sheffield, 1858: campo largo com plateia de cartola → placa ----------
function shSheffield(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -30, x1: 30 }], 540, 1100);
    let s = field("bgS") + Array.from({ length: 7 }, (_, i) => topHat(80 + i * 150, 860 + 10 * Math.sin(l * 0.2 + i), 0.18, 0)).join("") + wicket(540, 1300, 0.6, 0) + sepia(0.32);
    return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("SHEFFIELD", l - 3, 1720, "#ffe0a8"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1050);
  let s = bg("bgS2", "#c8a060", "#5a3a14") + `<g transform="translate(540 1050) rotate(${f2(-3 + Math.sin(k * 0.2))})"><rect x="-380" y="-220" width="760" height="440" rx="18" fill="#3a2a18" stroke="#1a1008" stroke-width="12"/><rect x="-350" y="-190" width="700" height="380" fill="#e8d8b0"/><text y="-40" font-family="Barlow Condensed" font-weight="800" font-size="110" text-anchor="middle" fill="#3a2a18">SHEFFIELD</text><text y="110" font-family="Barlow Condensed" font-weight="800" font-size="160" text-anchor="middle" fill="${RED}">1858</text></g>` + sepia(0.18);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 3 · Stephenson se prepara para arremessar (corpo inteiro) → close do rosto com costeletas ----------
function shBowler(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1400), wind = Math.sin(l * 0.25);
    let s = field("bgB") + whoV("front", { armL: [20, 40], armR: [lerp(60, 160, 0.5 + 0.5 * wind), lerp(60, -20, 0.5 + 0.5 * wind)], handR: "fist", face: { mouth: "press", brow: 0.8, look: [0, 4] } }, C.steph, 540, 1880, 1.4) + cball(640 + 60 * wind, 980 - 60 * wind) + sepia(0.22);
    return c.open + s + c.close + SHADE(700, 0.4) + tag("THE BOWLER", l - 3, 1720, "#ffe0a8"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  let s = field("bgB2") + face(C.steph, { mouth: "press", brow: 1.0, look: [4, 0] }, l, { s: 3.3, hy: 760 }) + sepia(0.22);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("H. H. STEPHENSON", k - 3, 1720, "#ffe0a8"); }

// ---------- 4 · três bolas, três wickets: um corte por bola ----------
function shWickets(l, len, k1, k2, k3) { const ks = [0, k2 - 2, k3 - 2], i = l >= ks[2] ? 2 : l >= ks[1] ? 1 : 0, k = l - ks[i], ln = (i < 2 ? ks[i + 1] : len) - ks[i];
  const hit = i === 0 ? k1 + 6 : 8, u = clamp((k) / hit), sc0 = [1.0, 1.6, 1.25][i], c = camBlock(k, ln, [{ s0: sc0, s1: sc0 + 0.06 }], [540, 600, 470][i], [1300, 1420, 1150][i]);
  let s = field("bgW" + i) + wicket(540, 1560, 1.5, clamp((k - hit) / 12)) + (u < 1 ? cball(lerp(i % 2 ? 1000 : 80, 540, u), lerp(900, 1380, u) - 160 * Math.sin(Math.PI * u), 34) : "") + sepia(0.2);
  for (let j = 0; j < 3; j++) s += `<circle cx="${430 + j * 110}" cy="1780" r="34" fill="${j <= i && k >= hit ? RED : "#3a2a18"}" fill-opacity="${j <= i && k >= hit ? 1 : 0.35}" stroke="#f4f4f0" stroke-width="5"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag(`${i + 1}/3`, k - hit, 1640, YEL); }

// ---------- 5 · "not the strange part": plateia murmurando, push no rosto do cavalheiro ----------
function shStrange(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.2 }], 540, 950);
  let s = field("bgX") + face(C.gent, { mouth: "o", brow: 0.9, look: [-6, 0] }, l, { s: 3.0, hy: 780, rot: 4 * Math.sin(l * 0.2) }) + topHat(540, 600, 0.95, -4) + sepia(0.22);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("WAIT…", l - 3, 1720, YEL); }

// ---------- 6 · duelo: Haaland × Ronaldo olhando para um chapéu vazio flutuando entre eles ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, k = sw ? l - kc : l, c = camBlock(k, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.06 }], 540, sw ? 1050 : 1100);
  let s = `<rect width="540" height="1920" fill="#2a8ac8"/><rect x="540" width="540" height="1920" fill="#b81a2a"/>` + glow(270, 1000, 320, 520, 0.35, "#bfe8ff", "dl") + glow(810, 1000, 320, 520, 0.35, "#ffb0a0", "dr");
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.8, look: [10, -6] } }, C.haa, 270, 1900, 1.15) + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "grin", brow: 0.7, look: [-10, -6] } }, C.cr, 810, 1900, 1.15);
  s += topHat(540, 980 + 24 * Math.sin(l * 0.18), 0.6, 8 * Math.sin(l * 0.12)) + glow(540, 940, 200, 160, 0.4, "#ffe27a", "hat");
  return c.open + s + c.close + SHADE(720, 0.45) + tag("HAALAND OR RONALDO?", l - 6, 1730, YEL); }

// ---------- 7 · a coleta: mãos pondo moedas no chapéu → chapéu entregue a Stephenson (freeze) ----------
function coin(x, y, r = 26) { return `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#e8b830" stroke="#7a5a08" stroke-width="5"/><circle cx="${f2(x)}" cy="${f2(y)}" r="${r * 0.6}" fill="none" stroke="#b88a10" stroke-width="3"/>`; }
function hand(x, y, r) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)})"><rect x="-60" y="0" width="120" height="400" rx="40" fill="#3a2d24"/><rect x="-62" y="-10" width="124" height="40" fill="#e8dcc0"/><ellipse cx="0" cy="-60" rx="66" ry="80" fill="#e8b890" stroke="#8a5a3a" stroke-width="6"/></g>`; }
function shCollect(l, len, kH) {
  if (l < kH) { const c = camBlock(l, kH, [{ s0: 1.0, s1: 1.1 }], 540, 1150);
    let s = bg("bgK", "#c8a060", "#4a2a10") + `<g transform="translate(540 1250) rotate(180) scale(1.2)">` + topHat(0, 0, 1, 0) + `</g>`;
    for (let i = 0; i < 5; i++) { const t = l - i * 7; if (t < 0) continue; const p = clamp(t / 10), x = 380 + i * 80, y = lerp(980, 1180, BZ.in(p));
      s += hand(lerp(x - 160, x, BZ.out(clamp(t / 6))), 860 - 20 * Math.sin(t * 0.2), i % 2 ? 160 : 200) + (p < 1 ? coin(x, y) : ""); }
    s += sepia(0.18);
    return c.open + s + c.close + SHADE(700, 0.4) + tag("A COLLECTION", l - 3, 1720, YEL); }
  const k = l - kH, c = camBlock(k, len - kH, [{ s0: 1.0, s1: 1.05 }], 540, 1000), u = BZ.out(clamp(k / 10));
  let s = field("bgK2") + face(C.steph, { mouth: "grin", eyes: k > 10 ? "happy" : undefined, brow: 0.6 }, l, { s: 3.2, hy: 800 }) + topHat(560, lerp(200, 640, u), 1.05, -6) + glow(540, 640, 300, 200, 0.4 * u, "#ffe27a", "k") + sepia(0.2);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("THE PRIZE: A HAT", k - 6, 1720, YEL); }

const S = { cr: q(SEG[1][0]) - 2, sh: q(SEG[2][0]) - 2, bw: q(SEG[3][0]) - 2, wk: q(SEG[4][0]) - 2, st: q(SEG[5][0]) - 2, du: q(SEG[6][0]) - 2, co: q(SEG[7][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.cr) { sc = shHook(f, S.cr); tx = textStatic("WHY A HAT?", 2, { size: 150, y: 330, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("#6", 99, { size: 70, y: 330 + 120, maxW: 900 }); }
  else if (f < S.sh) sc = shCricket(f - S.cr, S.sh - S.cr, q(T.cricket) - 2 - S.cr);
  else if (f < S.bw) sc = shSheffield(f - S.sh, S.bw - S.sh);
  else if (f < S.wk) sc = shBowler(f - S.bw, S.wk - S.bw);
  else if (f < S.st) sc = shWickets(f - S.wk, S.st - S.wk, q(T.w1) - S.wk, q(T.w2) - S.wk, q(T.w3) - S.wk);
  else if (f < S.du) sc = shStrange(f - S.st, S.du - S.st);
  else if (f < S.co) sc = shDuel(f - S.du, S.co - S.du);
  else if (f < S.end) sc = shCollect(f - S.co, S.end - S.co, q(T.collection) + 18 - S.co);
  else sc = shHook(f - S.end, N - S.end, { end: true });
  if (f >= S.cr && f < S.end) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) tx += text("A HAT-TRICK.", 1, f - S.end, { size: 150, y: 330, maxW: 900, style: "blur", stagger: 1 });
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.14"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
