// Football Mythos · #31 "Messi passed a penalty. He wasn't the first." — LEVE (~18 s, loop)
// 2016: Messi rola o pênalti para o lado e o Suárez marca · 1982: Cruyff toca para o lado, recebe de volta e marca com o gol vazio.
// Mesmo enquadramento de cima nos dois, cores de época no de 1982. Sem escudos. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Messi passed a penalty. He wasn't the first.", "2016. Instead of shooting, he rolls it sideways. Suárez scores.", "34 years earlier, Cruyff did the same. A pass, a return, an empty net.", "Smartest penalty ever, or disrespectful?"];
export const PLAN = [[0.08, 3.15], [3.5, 8.24], [8.59, 13.44], [14.29, 16.93]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).cruyff, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).cruyff; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.0 * 24);
const T = { gk16: 6.9, gk82: 12.0 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[2][0]) - 2, silence: [q(SEG[2][1]) + 4, q(SEG[3][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 18]];
export let DOODLE = 0;
const C = castL1Plain("p31_cruyff");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", GAR = "#a3123a", BLU = "#1a3f8f";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 1, 4, 99];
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


const pent = (x, y, r, rot = 0) => `<polygon transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)})" points="${[0, 1, 2, 3, 4].map((i) => `${f2(r * Math.sin(i * 1.2566))},${f2(-r * Math.cos(i * 1.2566))}`).join(" ")}" fill="#1c1c1c"/>`;
// bola na marca do pênalti + seta para o lado (gancho/loop)
function spot(l, o = {}) { const arrow = o.arrow ?? 1, wob = 3 * Math.sin(l * 0.4);
  let s = `<rect width="1080" height="1920" fill="#256e30"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${i * 340}" width="1080" height="170" fill="#2f8a3a"/>`).join("") + `<rect x="60" y="120" width="960" height="12" fill="#f4f4f0" fill-opacity="0.8"/>`;
  s += `<ellipse cx="540" cy="1230" rx="200" ry="40" fill="#000" fill-opacity="0.25"/><circle cx="540" cy="1260" r="22" fill="#f4f4f0"/>`;
  s += `<clipPath id="bc"><circle r="146"/></clipPath><g transform="translate(${f2(540 + wob)} 1120)"><circle r="150" fill="#f4f4f0" stroke="#111" stroke-width="10"/><g clip-path="url(#bc)"><g transform="rotate(${f2(l * 2)})">${pent(0, 0, 46)}${[0, 72, 144, 216, 288].map((a) => pent(128 * Math.sin(a * Math.PI / 180), -128 * Math.cos(a * Math.PI / 180), 40, a + 180)).join("")}</g></g></g>`;
  if (arrow > 0) { const L = 250 * BZ.out(clamp(arrow)) + 10 * Math.sin(l * 0.3); s += `<path d="M700,1120 L${f2(700 + L)},1120" stroke="${LIME}" stroke-width="26" stroke-linecap="round"/>` + (arrow >= 0.5 ? `<path d="M${f2(700 + L - 10)},1070 L${f2(700 + L + 50)},1120 L${f2(700 + L - 10)},1170 Z" fill="${LIME}"/>` : ""); }
  return s; }
function shHook(l, len, o = {}) { const end = !!o.end, tail = end ? clamp((l - (len - 16)) / 12) : 0;
  if (!end && l >= 44) { const c = camBlock(l - 44, len - 44, [{ s0: 1.8, s1: 1.95 }], 600, 1120); return c.open + spot(l, { arrow: 1 }) + c.close + SHADE(700, 0.4); }
  const push = end ? 1.08 - 0.08 * BZ.io(tail) : 1.0 + 0.08 * BZ.out(clamp(l / len));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.13), x1: 4 * Math.sin(l * 0.13) }], 540, 1150);
  return c.open + spot(l, { arrow: end ? 1 : 0.55 + 0.45 * clamp(l / 12) }) + dust(l, 10) + c.close + SHADE(700, 0.4); }

// campo de cima: área grande, gol em cima; tom de época (sépia) quando old
function box(l, old) { let s = `<rect width="1080" height="1920" fill="${old ? "#6a8a1e" : "#24802e"}"/>` + Array.from({ length: 8 }, (_, i) => `<rect y="${i * 240}" width="1080" height="120" fill="${old ? "#7a9a26" : "#2e9038"}" fill-opacity="0.6"/>`).join("");
  s += `<rect x="140" y="300" width="800" height="760" fill="none" stroke="#f4f4f0" stroke-width="9"/><rect x="340" y="300" width="400" height="260" fill="none" stroke="#f4f4f0" stroke-width="9"/><path d="M400,1060 A170,170 0 0 0 680,1060" fill="none" stroke="#f4f4f0" stroke-width="9"/><circle cx="540" cy="820" r="10" fill="#f4f4f0"/>`;
  s += `<rect x="420" y="220" width="240" height="80" fill="#e8ecf0" fill-opacity="0.8" stroke="#f4f4f0" stroke-width="6"/>`; return s; }
const dot = (x, y, a, b, n, num) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="44" fill="${a}" stroke="${b}" stroke-width="10"/>` + (num ? `<text x="${f2(x)}" y="${f2(y + 15)}" font-family="Barlow Condensed" font-weight="800" font-size="42" text-anchor="middle" fill="${n}">${num}</text>` : "");
// jogada: 0–0.35 bola rolada para o lado; 0.35–0.7 o companheiro chega e (old: devolve); 0.7–1 chute no gol
function play(l, u, old) { let s = box(l, old); const A = old ? ["#f4f4f0", "#c8102e", "#c8102e"] : [GAR, BLU, "#f2c200"];
  const t1 = clamp(u / 0.35), t2 = clamp((u - 0.35) / 0.35), t3 = clamp((u - 0.7) / 0.3);
  let bx, by;
  if (!old) { bx = lerp(540, 640, BZ.out(t1)); by = lerp(820, 790, t1); if (u > 0.7) { bx = lerp(640, 600, t3); by = lerp(790, 270, BZ.in(t3)); } }
  else { bx = lerp(540, 640, BZ.out(t1)); by = lerp(820, 790, t1); if (u > 0.35) { bx = lerp(640, 560, t2); by = lerp(790, 740, t2); } if (u > 0.7) { bx = lerp(560, 500, t3); by = lerp(740, 270, BZ.in(t3)); } }
  const taker = old ? [lerp(540, 560, t2), lerp(900, 760, t2)] : [540, lerp(900, 870, t1)];
  const mate = [lerp(760, 650, clamp(u / 0.4)), lerp(1000, 800, clamp(u / 0.4))];
  const gkx = old ? lerp(540, 680, clamp(u / 0.5)) : 540;
  s += dot(gkx, 330, old ? "#5a5f6a" : "#2b6a3a", "#1a1a1a", "#f4f4f0", "1") + dot(taker[0], taker[1], A[0], A[1], A[2], old ? "14" : "10") + dot(mate[0], mate[1], A[0], A[1], A[2], old ? "11" : "9");
  [[300, 1000], [800, 1060], [250, 900]].forEach(([x, y], i) => s += dot(x, y - 40 * clamp(u), old ? "#e8e2d2" : "#f4f4f0", "#7a7a7a", "#333", ""));
  BALL = [bx, by]; s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="18" fill="#fff" stroke="#111" stroke-width="4"/>`;
  if (u >= 1) s += glow(600, 270, 220, 140, 0.5, "#ffffff", "p" + (old ? 1 : 0));
  return s; }
let BALL = [540, 820];
const sepia = `<rect width="1080" height="1920" fill="#d0802a" fill-opacity="0.2"/>`;
function shPlay(l, len, kG, old) {
  if (l < kG) { const u = clamp((l - 6) / (kG - 14)), pl = play(l, u, old), c = u < 0.45 ? camBlock(l, kG, [{ s0: 1.1, s1: 1.2 }], 560, 1300) : camBlock(l, kG, [{ s0: 1.6, s1: 1.75 }], BALL[0], BALL[1] + 420);
    return c.open + `<rect width="1080" height="1920" fill="${old ? "#5f7a3a" : "#2f8a3a"}"/><g transform="translate(0 420)">` + pl + `</g>` + (old ? sepia : "") + c.close + SHADE(700, 0.4) + tag(old ? "1982" : "2016", l - 3, 1720, LIME); }
  const k = l - kG, c = camBlock(k, len - kG, [{ s0: 1.02, s1: 1.12 }], 540, 1050);
  if (!old) return c.open + night("bgK", "#0b1440", "#26357a") + face(C.gk16, { mouth: "o", brow: 0.9, look: [12 * Math.sin(k * 0.3), 0] }, l, { s: 3.0, hy: 840 }).svg + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("KEEPER FROZEN", k - 2, 1720, LIME);
  // 1982: gol vazio, a rede balança
  const bulge = 40 * Math.sin(Math.PI * clamp(k / 14));
  let s = `<rect width="1080" height="1920" fill="#3a4a2a"/><rect x="140" y="560" width="800" height="520" fill="#e8ecf0" fill-opacity="0.12" stroke="#f4f4f0" stroke-width="14"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${180 + i * 64},570 Q${180 + i * 64 + bulge * 0.3},${820 - bulge} ${180 + i * 64},1070" stroke="#d8d0bc" stroke-width="3" fill="none"/>`;
  for (let j = 0; j < 8; j++) s += `<path d="M150,${600 + j * 62} Q540,${600 + j * 62 - bulge} 930,${600 + j * 62}" stroke="#d8d0bc" stroke-width="3" fill="none"/>`;
  s += `<circle cx="${f2(500 + 4 * Math.sin(k))}" cy="${f2(830 - bulge * 0.6)}" r="30" fill="#fff" stroke="#111" stroke-width="5"/>` + face(C.gk82, { mouth: "o", brow: 0.7, look: [-14, 0] }, l, { s: 1.4, hy: 1250, cx: 880 }).svg;
  return c.open + s + sepia + c.close + SHADE(700, 0.4) + tag("EMPTY NET", k - 2, 1720, LIME); }

const S = { p16: q(SEG[1][0]) - 2, p82: q(SEG[2][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.p16) { sc = shHook(f, S.p16); tx = textStatic("MESSI COPIED", 99, { size: 120, y: 370, maxW: 900 }) + textStatic("MESSI", 0, { size: 120, y: 370, maxW: 900 }) + textStatic("SOMEONE?", 99, { size: 120, y: 370 + 114, maxW: 900 }); }
  else if (f < S.p82) sc = shPlay(f - S.p16, S.p82 - S.p16, q(T.gk16) - S.p16, false);
  else if (f < S.end) sc = shPlay(f - S.p82, S.end - S.p82, q(T.gk82) - S.p82, true);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }
  if (f < S.end && f >= S.p16) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("SMART|OR RUDE?", 1, l, { size: 130, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.15"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
