// Football Mythos · #22 "Did Enemies Really Play Football at Christmas?" — PRINCIPAL (~42 s, loop) · mito desvendado, DATADO 24/12.
// Tom respeitoso: nada de violência gráfica, nenhuma arma em quadro. Cartas e caderno com texto ilegível. Bale e Rooney de terno (filme de 2014), sem marca.
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Did enemy soldiers really play football at Christmas?", "Christmas Eve, 1914. The Western Front. Frozen trenches.", "Then, from the German side… singing. Candles on little trees.", "The British sing back. But that's not the strange part…", "At dawn, men climb out. Unarmed. Into no man's land.", "They swap cigarettes, buttons, photos of home.", "A century later, Bale and Rooney read their letters aloud.", "One German officer even wrote down a score. British records deny any match.", "So pick a side: real match, or beautiful myth?", "The letters say yes: kickabouts in no man's land.", "A full match? Never proven. Within days, the war was back…"];
export const PLAN = [[0.08, 3.18], [3.56, 7.68], [8.06, 11.76], [12.14, 14.44], [14.82, 18.56], [18.94, 21.67], [22.05, 25.13], [25.51, 29.55], [29.93, 32.52], [33.5, 36.4], [36.78, 40.06]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).natal, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).natal; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.5 * 24);
const T = { front: 5.62, singing: 9.69, candles: 10.15, strange: 13.28, climb: 15.52, unarmed: 16.75, score: 27.16, british: 27.81, kick: 34.91, never: 37.7, days: 38.35 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[9][0]), silence: [q(SEG[8][1]) + 2, q(SEG[9][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.kick) + 8, q(T.kick) + 26]];
export let DOODLE = 0;
const C = castL1Plain("p22_natal");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 5, 8, 5, 6, 1, 7, 4, 4, 99];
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
const snow = (l, n = 46, sp = 1) => { let s = ""; for (let i = 0; i < n; i++) { const R = rng(3100 + i), r = 2 + R() * 6, x = (R() * 1080 + 40 * Math.sin(l * 0.04 + i)) % 1080, y = ((R() * 1920 + l * (2 + R() * 3) * sp) % 1980) - 30;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff" fill-opacity="${f2(0.35 + 0.4 * R())}"/>`; } return s; };
const night = (id, c1 = "#1e3a6a", c2 = "#040814") => bg(id, c1, c2);
// bola de couro antiga com cadarço; frost 0..1
const oldBall = (x, y, r, frost = 0, rot = 0) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})"><circle r="${r}" fill="#8a5a2a" stroke="#2a1608" stroke-width="${f2(r * 0.06)}"/>` +
  `<path d="M${-r},0 Q0,${-r * 0.35} ${r},0" fill="none" stroke="#5a3414" stroke-width="${f2(r * 0.05)}"/><path d="M0,${-r} Q${r * 0.35},0 0,${r}" fill="none" stroke="#5a3414" stroke-width="${f2(r * 0.05)}"/>` +
  `<path d="M${-r * 0.12},${-r * 0.55} L${r * 0.12},${-r * 0.55} M${-r * 0.12},${-r * 0.42} L${r * 0.12},${-r * 0.42} M${-r * 0.12},${-r * 0.29} L${r * 0.12},${-r * 0.29}" stroke="#e8d8b0" stroke-width="${f2(r * 0.05)}"/>` +
  `<circle r="${r}" fill="#eaf4ff" fill-opacity="${f2(0.45 * frost)}"/><ellipse cx="${-r * 0.35}" cy="${-r * 0.4}" rx="${r * 0.3}" ry="${r * 0.18}" fill="#fff" fill-opacity="0.25"/></g>`;
// chapéus: topY = topo da cabeça em px, u = px por unidade do rig (S no close, s no corpo inteiro)
const capWool = (cx, topY, u) => `<g transform="translate(${f2(cx)} ${f2(topY)}) scale(${f2(u)})"><path d="M-66,62 C-70,-6 -40,-22 0,-22 C40,-22 70,-6 66,62 Z" fill="#6a5e3a" stroke="#2a2412" stroke-width="4"/>` +
  `<rect x="-70" y="44" width="140" height="26" rx="10" fill="#5a4e2e" stroke="#2a2412" stroke-width="4"/>` + [-40, -20, 0, 20, 40].map((x) => `<path d="M${x},-14 L${x * 1.1},44" stroke="#4a3e22" stroke-width="3" opacity="0.6"/>`).join("") + `</g>`;
const pickel = (cx, topY, u) => `<g transform="translate(${f2(cx)} ${f2(topY)}) scale(${f2(u)})"><path d="M-68,66 C-72,0 -40,-16 0,-16 C40,-16 72,0 68,66 Z" fill="#8a8a6a" stroke="#2a2a1a" stroke-width="4"/>` +
  `<path d="M-74,62 Q0,84 74,62 L78,72 Q0,96 -78,72Z" fill="#3a3a2a"/><path d="M-9,-14 L0,-62 L9,-14Z" fill="#8a8a6a" stroke="#2a2a1a" stroke-width="4"/><circle cy="-14" r="10" fill="#8a8a6a" stroke="#2a2a1a" stroke-width="3"/></g>`;
const breath = (x, y, l, u = 1) => { let s = ""; for (let i = 0; i < 3; i++) { const p = ((l * 0.035) + i / 3) % 1; s += `<ellipse cx="${f2(x + 40 * p * u)}" cy="${f2(y - 60 * p * u)}" rx="${f2((20 + 50 * p) * u)}" ry="${f2((12 + 26 * p) * u)}" fill="#e8f0ff" fill-opacity="${f2(0.28 * (1 - p))}"/>`; } return s; };
const candle = (x, y, l, s = 1) => { const fl = 1 + 0.15 * Math.sin(l * 0.9 + x); return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})"><rect x="-6" y="-30" width="12" height="30" fill="#f4ecd8"/><ellipse cy="${f2(-40 * fl)}" rx="7" ry="${f2(13 * fl)}" fill="#ffd36a"/><ellipse cy="${f2(-38 * fl)}" rx="3" ry="6" fill="#fff6d0"/></g>` + glow(x, y - 40 * s, 60 * s, 60 * s, 0.4, "#ffc86a", "c" + Math.round(x)); };
const tree = (x, y, s, l) => `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})"><rect x="-8" y="-10" width="16" height="40" fill="#4a2e18"/><path d="M0,-170 L60,-60 L30,-60 L80,10 L-80,10 L-30,-60 L-60,-60Z" fill="#1f4a2a" stroke="#0e2414" stroke-width="5"/></g>` +
  candle(x - 40 * s, y - 20 * s, l, s * 0.8) + candle(x + 40 * s, y - 20 * s, l + 5, s * 0.8) + candle(x, y - 130 * s, l + 9, s * 0.7);
// trincheira: muros de sacos de areia dos dois lados, fundo de lama congelada
const trench = (id, l) => night(id, "#24406e", "#05080f") + snow(l, 20, 0.6) + `<rect y="1350" width="1080" height="570" fill="#3a2e24"/><path d="M0,1360 Q540,1330 1080,1360" stroke="#d8e4f0" stroke-width="10" fill="none" opacity="0.5"/>` +
  [0, 1].map((side) => Array.from({ length: 7 }, (_, r) => Array.from({ length: 3 }, (_, c) => { const x = side ? 1080 - 60 - c * 110 - (r % 2) * 50 : 60 + c * 110 + (r % 2) * 50, y = 1320 - r * 90; return `<rect x="${x - 55}" y="${y}" width="110" height="80" rx="26" fill="${(r + c) % 2 ? "#8a7a5a" : "#7a6a4a"}" stroke="#3a2e1e" stroke-width="5"/><rect x="${x - 45}" y="${y}" width="90" height="12" rx="6" fill="#e8f0f8" opacity="0.7"/>`; }).join("")).join("")).join("");
const wire = (y, l) => `<path d="M0,${y} ${Array.from({ length: 22 }, (_, i) => `Q${i * 50 + 25},${y + (i % 2 ? -26 : 26)} ${(i + 1) * 50},${y}`).join(" ")}" stroke="#6a6a70" stroke-width="4" fill="none"/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${60 + i * 105},${y - 50} L${60 + i * 105},${y + 40}" stroke="#4a3a28" stroke-width="10"/>`).join("");
const noMans = (id, l, dawn = 0) => bg(id, dawn ? "#e8a07a" : "#24406e", dawn ? "#3a3a6a" : "#05080f") + (dawn ? glow(540, 1050, 700, 200, 0.6, "#ffd0a0", "dn") : "") + `<rect y="1050" width="1080" height="870" fill="#b4cdee"/>` +
  Array.from({ length: 6 }, (_, i) => { const R = rng(400 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1150 + R() * 700)}" rx="${f2(80 + R() * 90)}" ry="${f2(24 + R() * 20)}" fill="#a8b4c4" opacity="0.6"/>`; }).join("") + wire(1060, l) + (dawn ? `<rect width="1080" height="1920" fill="#ff7a4a" fill-opacity="0.2"/>` : "");
const bank = (y, l, col = "#bcd3f0") => `<path d="M-20,${y + 30} Q160,${y - 40} 340,${y + 10} T700,${y} T1100,${y + 20} L1100,1940 L-20,1940Z" fill="${col}"/><path d="M-20,${y + 60} Q300,${y + 10} 620,${y + 50} T1100,${y + 40}" stroke="#b8c6d6" stroke-width="8" fill="none" opacity="0.7"/>`;
const sandFront = (y) => `<rect y="${y}" width="1080" height="${1960 - y}" fill="#3a2e24"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="${i * 115 - 30}" y="${y - 40 + (i % 2) * 10}" width="120" height="84" rx="26" fill="${i % 2 ? "#8a7a5a" : "#7a6a4a"}" stroke="#3a2e1e" stroke-width="5"/><rect x="${i * 115 - 20}" y="${y - 40 + (i % 2) * 10}" width="100" height="12" rx="6" fill="#e8f0f8" opacity="0.7"/>`).join("");
const gloves = (x, y, r) => [-1, 1].map((d) => `<ellipse cx="${f2(x + d * r * 0.95)}" cy="${f2(y + r * 0.15)}" rx="${f2(r * 0.32)}" ry="${f2(r * 0.5)}" fill="#6a5e3a" stroke="#2a2412" stroke-width="5"/>`).join("");
function brClose(l, o = {}) { const S = o.s ?? 3.2, hy = o.hy ?? 780, cx = o.cx ?? 540, feet = hy + 700 * S, top = feet - 790 * S, M = o.M ?? C.brit;
  let s = face(M, { mouth: o.mouth ?? "press", brow: o.brow ?? 0.2, look: o.look ?? [0, 0], eyes: o.eyes }, l, { s: S, hy, cx, rot: o.rot ?? 0, armL: o.armL, armR: o.armR, handL: o.handL, handR: o.handR });
  s += (o.helmet ? pickel : capWool)(cx, top + 6 * S, S * 0.98);
  if (!o.helmet) s += `<ellipse cx="${f2(cx - 52 * S)}" cy="${f2(hy + 8 * S)}" rx="${f2(14 * S)}" ry="${f2(8 * S)}" fill="#e84a4a" fill-opacity="0.35"/><ellipse cx="${f2(cx + 52 * S)}" cy="${f2(hy + 8 * S)}" rx="${f2(14 * S)}" ry="${f2(8 * S)}" fill="#e84a4a" fill-opacity="0.35"/>`;
  if (o.breath !== false) s += breath(cx + 70 * S, hy + 70 * S, l, S / 3.2);
  return s; }
function soldier(M, pose, x, y, s, helmet) { const top = y - 900 * s; return whoV("front", pose, M, x, y, s) + (helmet ? pickel : capWool)(x, top + 4 * s, s); }

// ---------- 0 · gancho = capa: soldado britânico com a bola. A cada 0,5 s: bola sobe → olha de lado → sorriso → geada na bola ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(3, Math.floor(l / 12));
  const up = end ? 1 : 0.75 + 0.25 * BZ.out(clamp(l / 10)), z = end ? 1.0 + 0.08 * (1 - BZ.io(clamp(l / len))) : 1.0 + 0.08 * BZ.io(clamp(l / len)), c = camBlock(l, len, [{ s0: z, s1: z }], 540, 1000);
  let s = night("bgH", "#24406e", "#05080f") + glow(540, 950, 560, 520, 0.35, "#a8c8ff", "h");
  s += brClose(l, { look: b === 1 ? [-8, 0] : [0, 0], mouth: b >= 2 ? "smile" : "press", brow: b >= 2 ? 0.5 : 0.1 });
  const by = lerp(1560, 1300, up); s += oldBall(540, by, 150, end ? 0 : b >= 3 ? clamp((l - 36) / 8) : 0, 8 * Math.sin(l * 0.08)) + gloves(540, by, 150);
  return c.open + s + snow(l) + c.close + SHADE(700, 0.4); }

// ---------- 1 · véspera de Natal 1914: trincheira com neve, soldado esfrega as mãos, velas → corte no rosto ----------
function shTrench(l, len, kc) { const close = l >= kc, k = close ? l - kc : l, rub = Math.sin(l * 0.7);
  const c = close ? camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 900) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -20, x1: 20 }], 540, 1500);
  if (!close) { let s = trench("bgT", l) + candle(330, 1340, l, 1.2) + candle(760, 1330, l + 4, 1.1);
    s += soldier(C.brit, { armL: [30, 115 + 12 * rub], armR: [30, 115 - 12 * rub], handL: "open", handR: "open", face: { mouth: "press", brow: -0.2 } }, 540, 1900, 1.15) + sandFront(1380);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("CHRISTMAS EVE 1914", l - 6, 1720); }
  let s = night("bgT2", "#3a2a4a", "#0a0610") + glow(540, 1500, 500, 300, 0.45, "#ffc86a", "t2");
  s += brClose(l, { armL: [30, 125 + 10 * rub], armR: [30, 125 - 10 * rub], handL: "open", handR: "open", brow: -0.4, s: 3.0 });
  return c.open + s + snow(l, 30) + c.close + SHADE(700, 0.4) + tag("FROZEN", k - 4, 1720, "#9ac8ff"); }

// ---------- 2 · do lado alemão… cantando → arvorezinhas com velas na borda da trincheira ----------
function notes(l, x, y) { let s = ""; for (let i = 0; i < 4; i++) { const p = ((l * 0.02) + i / 4) % 1; s += `<text x="${f2(x + 120 * p + 30 * Math.sin(p * 6 + i))}" y="${f2(y - 380 * p)}" font-size="${f2(70 + 30 * p)}" fill="#fff2c8" fill-opacity="${f2(0.8 * (1 - p))}">${i % 2 ? "♪" : "♫"}</text>`; } return s; }
function shGerman(l, len, kc) { if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 950), sing = l > 10;
    let s = night("bgG", "#2a3a4a", "#05080c") + glow(540, 950, 520, 480, 0.3, "#ffd98a", "g") + brClose(l, { M: C.ger, helmet: true, mouth: sing ? (Math.floor(l / 8) % 2 ? "o" : "open") : "press", brow: 0.3, eyes: sing ? "closed" : undefined, s: 3.0 });
    if (sing) s += notes(l, 760, 900);
    return c.open + s + snow(l, 30) + c.close + SHADE(700, 0.4) + tag("SINGING?", l - 12, 1720, YEL); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.15, y0: 0, y1: -30 }], 540, 1100);
  let s = night("bgG2", "#24406e", "#05080f") + `<rect y="1250" width="1080" height="670" fill="#3a2e24"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 125 - 20}" y="1180" width="120" height="80" rx="26" fill="${i % 2 ? "#8a7a5a" : "#7a6a4a"}" stroke="#3a2e1e" stroke-width="5"/>`).join("");
  s += tree(250, 1200, 1.1, k) + tree(560, 1190, 1.5, k + 3) + tree(860, 1200, 1.05, k + 6) + notes(k, 500, 1000);
  return c.open + s + snow(l, 30) + c.close; }

// ---------- 3 · os britânicos cantam de volta (velas refletidas nos olhos) → "the strange part" ----------
function shBack(l, len, kc) { const st = l >= kc, k = st ? l - kc : l, c = st ? camBlock(k, len - kc, [{ s0: 1.25, s1: 1.4 }], 540, 900) : camBlock(l, kc, [{ s0: 1.0, s1: 1.06 }], 540, 950);
  let s = night(st ? "bgB2" : "bgB", st ? "#141a2a" : "#3a2a4a", "#04060c") + glow(540, 960, 520, 480, st ? 0.15 : 0.4, "#ffc86a", "b");
  s += brClose(l, { mouth: st ? "press" : Math.floor(l / 8) % 2 ? "open" : "o", brow: st ? 0.8 : 0.3, look: st ? [8, 0] : [0, -2] });
  if (!st) s += notes(l, 760, 900) + candle(220, 1700, l, 1.4) + candle(860, 1720, l + 3, 1.3);
  return c.open + s + snow(l, 30) + c.close + SHADE(700, 0.4); }

// ---------- 4 · ao amanhecer, sobem da trincheira de mãos vazias e se cumprimentam ----------
function shDawn(l, len, kc) { if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.06 }], 540, 1300), rise = BZ.out(clamp(l / 30));
    let s = noMans("bgD", l, 1);
    s += soldier(C.brit, { armL: [40, 20], armR: [40, 20], face: { mouth: "press", brow: 0.2 } }, 300, lerp(2300, 1850, rise), 1.0) + soldier(C.ger, { armL: [40, 20], armR: [40, 20], face: { mouth: "press", brow: 0.2 } }, 780, lerp(2350, 1850, rise), 1.0, true);
    s += bank(1400, l);
    return c.open + s + c.close + SHADE(720, 0.4); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.6, s1: 1.7 }], 540, 1250), meet = BZ.io(clamp(k / 18));
  let s = noMans("bgD2", l, 1) + soldier(C.brit, { armL: [6, -100], armR: [lerp(40, 80, meet), lerp(20, 0, meet)], handR: "open", face: { mouth: "smile", brow: 0.4, look: [6, 0] } }, lerp(300, 410, meet), 1850, 1.0) +
    soldier(C.ger, { armL: [lerp(40, 80, meet), lerp(20, 0, meet)], armR: [6, -100], handL: "open", face: { mouth: "smile", brow: 0.4, look: [-6, 0] } }, lerp(780, 670, meet), 1850, 1.0, true) + bank(1400, l);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("NO GUNS", k - 4, 1720, YEL); }

// ---------- 5 · trocam cigarros, botões, fotos de casa: dois rostos sorrindo e os objetos passando ----------
const item = (t, x, y, r) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)})">` + (t === 0 ? `<rect x="-60" y="-9" width="120" height="18" rx="6" fill="#f4f0e4" stroke="#6a5a3a" stroke-width="3"/><rect x="40" y="-9" width="20" height="18" fill="#c88a4a"/>` :
  t === 1 ? `<circle r="26" fill="#c8a24a" stroke="#6a5014" stroke-width="5"/><circle cx="-7" cy="-7" r="4" fill="#6a5014"/><circle cx="7" cy="7" r="4" fill="#6a5014"/>` :
  `<rect x="-70" y="-90" width="140" height="180" fill="#f4efe0" stroke="#8a7a5a" stroke-width="4"/><rect x="-56" y="-76" width="112" height="120" fill="#8a7a62"/><circle cy="-30" r="22" fill="#5a4a38"/><path d="M-40,40 Q0,0 40,40Z" fill="#5a4a38"/>`) + `</g>`;
function shSwap(l, len) { const kc = Math.round(len * 0.5), two = l >= kc, k = two ? l - kc : l, c = camBlock(k, two ? len - kc : kc, [{ s0: two ? 1.08 : 1.0, s1: two ? 1.14 : 1.05 }], 540, 1000);
  let s = noMans(two ? "bgS2" : "bgS", l, 1) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.15"/>`;
  s += brClose(l, { s: 1.9, hy: 900, cx: 280, mouth: "smile", look: [6, 0], breath: false }) + brClose(l, { M: C.ger, helmet: true, s: 1.9, hy: 900, cx: 800, mouth: "smile", look: [-6, 0], breath: false }) + bank(1540, l);
  for (let i = 0; i < 3; i++) { const t0 = (two ? kc : 0) + i * 12, p = clamp((l - t0) / 14), dir = i % 2 ? -1 : 1, x = lerp(dir > 0 ? 360 : 720, dir > 0 ? 720 : 360, BZ.io(p)), y = 1600 - 160 * Math.sin(Math.PI * p);
    if (l >= t0 && (two ? i >= 1 : i <= 1)) s += item(i, x, y - 200, 20 * Math.sin(l * 0.1 + i)); }
  s = s.replace("<!--bank-->", "");
  return c.open + s + c.close + SHADE(720, 0.3); }

// ---------- 6 · 100 anos depois: cartas antigas voando → Bale e Rooney de terno lendo ----------
const letter = (x, y, r, s = 1) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(r)}) scale(${f2(s)})"><rect x="-120" y="-160" width="240" height="320" fill="#f2e6c8" stroke="#a08a5a" stroke-width="5"/>` +
  Array.from({ length: 8 }, (_, i) => `<path d="M-90,${-120 + i * 34} q20,-8 40,0 t40,0 t40,0 t40,0" stroke="#4a3a2a" stroke-width="4" fill="none" opacity="0.5"/>`).join("") + `</g>`;
function shLetters(l, len) { const kc = Math.round(len * 0.4);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 960); let s = bg("bgL", "#7a4a1a", "#1a0a04");
    for (let i = 0; i < 7; i++) { const R = rng(600 + i), p = (l + i * 8) / 50; s += letter(f2(R() * 1080), f2(1900 - p * 1300 - R() * 200), 30 * Math.sin(l * 0.06 + i), 0.8 + R() * 0.5); }
    return c.open + s + c.close + tag("100 YEARS LATER", l - 4, 1720); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
  let s = bg("bgL2", "#2a3a7a", "#080a1a") + glow(540, 900, 600, 500, 0.35, "#ffe0b0", "l2");
  s += whoV("front", { armL: [30, 120], armR: [30, 120], handL: "open", handR: "open", face: { mouth: "press", brow: 0.1, look: [0, 8] } }, C.bale, 290, 1950, 1.35) + letter(290, 1330, -4, 0.7);
  s += whoV("front", { armL: [30, 120], armR: [30, 120], handL: "open", handR: "open", face: { mouth: "press", brow: 0.1, look: [0, 8] } }, C.rooney, 790, 1950, 1.35) + letter(790, 1330, 5, 0.7) + `<rect y="1520" width="1080" height="420" fill="#1a1c22"/><rect y="1510" width="1080" height="16" fill="#3a3d48"/>`;
  return c.open + s + c.close + SHADE(720, 0.3); }

// ---------- 7 · oficial alemão escreve um placar (ilegível) → carimbo "?" ----------
function shScore(l, len) { const kB = q(T.british) - S.score;
  if (l < kB) { const c = camBlock(l, kB, [{ s0: 1.0, s1: 1.1 }], 540, 1000), w = Math.sin(l * 0.9);
    let s = bg("bgO", "#4a3a2a", "#100a06") + glow(540, 1300, 500, 300, 0.45, "#ffc86a", "o") + brClose(l, { M: C.off, helmet: true, look: [0, 8], s: 2.6, hy: 760, armL: [20, 60], armR: [30, 90], handR: "fist", breath: false });
    s += `<g transform="translate(540 1560) rotate(-6)"><rect x="-300" y="-160" width="600" height="320" fill="#f2e6c8" stroke="#a08a5a" stroke-width="6"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M-250,${-110 + i * 55} q30,-10 60,0 t60,0 t60,0 t60,0 t60,0 t60,0" stroke="#3a2a1a" stroke-width="5" fill="none" opacity="${f2(clamp((l - i * 8) / 8) * 0.6)}"/>`).join("") +
      `<rect x="${f2(-60 + 120 * clamp(l / 50))}" y="-40" width="14" height="140" rx="6" fill="#2a2a2a" transform="rotate(${f2(20 + 6 * w)} 0 0)"/></g>`;
    return c.open + s + c.close + SHADE(720, 0.3) + tag("A SCORE?", l - 8, 1720, YEL); }
  const k = l - kB, c = camBlock(k, len - kB, [{ s0: 1.25, s1: 1.32 }], 540, 1000), u = BZ.out(clamp(k / 6));
  let s = bg("bgO2", "#4a3a2a", "#100a06") + `<g transform="translate(540 1000) rotate(-6)"><rect x="-400" y="-260" width="800" height="520" fill="#f2e6c8" stroke="#a08a5a" stroke-width="8"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M-340,${-190 + i * 70} q40,-12 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0" stroke="#3a2a1a" stroke-width="7" fill="none" opacity="0.55"/>`).join("") + `</g>`;
  s += `<g transform="translate(540 1000) rotate(-12) scale(${f2(1.5 - 0.5 * u)})" opacity="${f2(u)}"><circle r="200" fill="none" stroke="${RED}" stroke-width="18"/><text y="110" font-family="Barlow Condensed" font-weight="800" font-size="320" text-anchor="middle" fill="${RED}">?</text></g>`;
  return `<g transform="${k < 6 ? `translate(${f2(8 * Math.sin(k * 3))} 0)` : ""}">` + c.open + s + c.close + `</g>`; }

// ---------- 8 · tela dividida: bola na lama × "?" na neve ----------
function shSplit(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.7 : 1.0, s1: sw ? 1.85 : 1.15, x0: sw ? 230 : -30, x1: sw ? 260 : 30 }], sw ? 300 : 540, sw ? 1400 : 1100);
  let s = `<rect width="540" height="1920" fill="#4a3424"/><rect x="540" width="540" height="1920" fill="#dfe8f2"/>` + Array.from({ length: 8 }, (_, i) => { const R = rng(800 + i); return `<ellipse cx="${f2(R() * 520)}" cy="${f2(1200 + R() * 600)}" rx="${f2(40 + R() * 60)}" ry="${f2(12 + R() * 10)}" fill="#2a1e14" opacity="0.6"/>`; }).join("");
  s += oldBall(270, 1400 + 8 * Math.sin(l * 0.2), 130, 0, 10) + `<text x="810" y="1520" font-family="Barlow Condensed" font-weight="800" font-size="420" text-anchor="middle" fill="#5a7aa8">?</text>` + `<g clip-path="none">` + snow(l, 18) + `</g>`;
  s += `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  const p = sw ? 1 + 0.06 * Math.exp(-(l - kc) / 5) : 1;
  return c.open + s + c.close + `<g transform="translate(540 1720) scale(${f2(p)}) translate(-540 -1720)">` + tag("MATCH OR MYTH?", l - 4, 1720, YEL) + `</g>`; }

// ---------- 9 · os chutes na terra de ninguém: grupo misto, bola no ar (freeze) ----------
function shKick(l, len) { const kK = q(T.kick) - S.kick, hold = l >= kK + 8 && l < kK + 26, lt = hold ? kK + 8 : l >= kK + 26 ? l - 18 : l;
  const c = camBlock(lt, len - 18, [{ s0: 1.0, s1: 1.12 }], 540, 1400);
  let s = noMans("bgK", lt, 1);
  const u = clamp((lt - kK) / 20), bx = lerp(420, 700, u), by = lerp(1780, 1780, u) - 700 * Math.sin(Math.PI * Math.min(u, 1)) * (u < 1 ? 1 : 0);
  s += soldier(C.ger2, { armL: [60, 20], armR: [60, 20], face: { mouth: "smile", eyes: "happy" } }, 180, 1820, 0.8, true) + soldier(C.brit2, { armL: [80, 0], armR: [40, 30], face: { mouth: "grin", eyes: "happy" } }, 900, 1840, 0.85);
  s += soldier(C.brit, lt < kK ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.6 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "grin", brow: 0.6 } }, 400, 1900, 1.0);
  s += soldier(C.ger, { armL: [80, 0], armR: [80, 0], handL: "open", handR: "open", face: { mouth: "o", brow: 0.6, look: [-4, -6] } }, 720, 1890, 0.95, true);
  s += bank(1400, lt) + oldBall(bx, lt < kK ? 1390 : by - 420, 46, 0, lt * 12);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("KICKABOUTS", l - 6, 1720, YEL); }

// ---------- 10 · a bola sozinha na neve, a luz esfria → volta ao soldado do quadro 0 (loop) ----------
function shEnd(l, len) { const kE = len - 30;
  if (l < kE) { const kD = q(T.days) - S.end, cl = l >= kD, c = cl ? camBlock(l - kD, kE - kD, [{ s0: 1.8, s1: 1.95 }], 540, 1560) : camBlock(l, kD, [{ s0: 1.0, s1: 1.12 }], 540, 1500), cool = clamp(l / kE);
    let s = noMans("bgE", l, 0) + `<rect width="1080" height="1920" fill="#e8a07a" fill-opacity="${f2(0.25 * (1 - cool))}"/><rect width="1080" height="1920" fill="#3a6ad0" fill-opacity="${f2(0.18 * cool)}"/>` + oldBall(540, 1560, 70, cool * 0.8, 6) + `<ellipse cx="540" cy="1630" rx="80" ry="14" fill="#7a8aa0" opacity="0.5"/>` + snow(l, 50);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("NEVER PROVEN", l - q(T.never) + S.end - 2, 1720, "#9ac8ff"); }
  return shHook(l - kE, 30, { end: true }); }

const S = { tr: q(SEG[1][0]) - 2, ger: q(SEG[2][0]) - 2, back: q(SEG[3][0]) - 2, dawn: q(SEG[4][0]) - 2, swap: q(SEG[5][0]) - 2, let: q(SEG[6][0]) - 2, score: q(SEG[7][0]) - 2, split: q(SEG[8][0]) - 2, kick: q(SEG[9][0]) - 2, end: q(SEG[10][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("THE CHRISTMAS", 99, { size: 120, y: 320, maxW: 900 }) + textStatic("MATCH?", 0, { size: 120, y: 320 + 118, maxW: 900 }).replace(/#b8f135/gi, RED);
  if (f < S.tr) { sc = shHook(f, S.tr); tx = title(); }
  else if (f < S.ger) sc = shTrench(f - S.tr, S.ger - S.tr, q(T.front) - S.tr + 6);
  else if (f < S.back) sc = shGerman(f - S.ger, S.back - S.ger, q(T.candles) - S.ger);
  else if (f < S.dawn) sc = shBack(f - S.back, S.dawn - S.back, q(T.strange) - S.back);
  else if (f < S.swap) sc = shDawn(f - S.dawn, S.swap - S.dawn, q(T.unarmed) - S.dawn);
  else if (f < S.let) sc = shSwap(f - S.swap, S.let - S.swap);
  else if (f < S.score) sc = shLetters(f - S.let, S.score - S.let);
  else if (f < S.split) sc = shScore(f - S.score, S.split - S.score);
  else if (f < S.kick) sc = shSplit(f - S.split, S.kick - S.split);
  else if (f < S.end) sc = shKick(f - S.kick, S.end - S.kick);
  else sc = shEnd(f - S.end, N - S.end);
  if (f >= S.tr && f < S.end) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end, kE = N - S.end - 30; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[10].toUpperCase(), 3, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
