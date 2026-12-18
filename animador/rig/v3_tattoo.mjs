// Football Mythos · #50 "Ronaldo has no tattoos. Not one." — LEVE (~17 s, loop)
// Ronaldo não tem tatuagens; o motivo mais citado é a doação regular de sangue (tatuagem recente obriga a esperar meses para doar).
// Sem nome do colega/filho, sem número de doações. Camisa branca lisa com o 7, sem escudo. v1 (18/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Ronaldo has no tattoos. Not one.", "And it's on purpose.", "He's a regular blood donor.", "A fresh tattoo means you have to wait months before giving blood.", "So he stays ink-free. Classy… or would you still get one?"];
export const PLAN = [[0.08, 3.34], [3.74, 5.14], [5.54, 7.18], [7.58, 11.78], [12.53, 16.26]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).tattoo, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).tattoo; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
const T_FRESH = 7.6, T_MONTHS = 9.7;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[3][1]) + 2, silence: [q(SEG[3][1]) + 2, q(SEG[4][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 40, N]];
export let DOODLE = 0;
const C = castL1Plain("p50_tattoo");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 3, 6, 99];
function caption(f) { if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) { const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 76, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 }); }
  return ""; }
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="${LIME}" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }), k, cx, hy }; }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const night = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const stadium = (l, id) => night(id, "#16307a", "#04060f") + crowd(-20, 520, 1120, 640, ["#f6f6f3", "#2a5ad0", "#f2c94c", "#d8263a"], 50, l, 0.8, 10, 28) + floodlights(l, 420, 4, 0.9) + `<rect y="1160" width="1080" height="760" fill="#0a1020" fill-opacity="0.55"/>`;
// lupa passando pela pele limpa
const magnifier = (x, y, s = 1) => `<g transform="translate(${f2(x)} ${f2(y)}) scale(${s})"><circle r="120" fill="#cfe8ff" fill-opacity="0.18" stroke="#e8eef4" stroke-width="18"/><circle r="120" fill="none" stroke="#1a1d24" stroke-width="5"/><path d="M84,84 L190,190" stroke="#2a2d34" stroke-width="34" stroke-linecap="round"/><path d="M-60,-70 Q-20,-100 30,-90" stroke="#fff" stroke-width="10" fill="none" stroke-opacity="0.7"/></g>`;

// SIUUU: up = altura do pulo (0 no chão); braços abertos para baixo, peito para a frente
function siuuu(l, up, o = {}) { const sq = o.land ?? 0;
  const F = face(C.cr7, { mouth: o.mouth ?? "shout", brow: 1.0, eyes: o.eyes }, l, { s: o.s ?? 3.0, hy: (o.hy ?? 960) - 120 * up + 30 * sq, armL: [lerp(30, 60, up), 6], armR: [lerp(30, 60, up), 6], handL: "open", handR: "open" });
  return `<g transform="translate(540 1920) scale(${f2(1 + 0.08 * sq)} ${f2(1 - 0.08 * sq)}) translate(-540 -1920)">` + F.svg + `</g>`; }

// ---------- 0 · gancho = capa: SIUUU de frente. Pulo (0) → aterrissa (0,5 s) → push-in no antebraço (1 s) → lupa na pele (1,5 s) → close do antebraço (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 48) { const k = l - 48, c = camBlock(k, len - 48, [{ s0: 1.7, s1: 1.82 }], 200, 1700);
    return c.open + stadium(l, "nbH2") + siuuu(l, 0, { mouth: "smile" }) + magnifier(lerp(90, 260, BZ.io(clamp(k / 30))), 1650, 0.8) + c.close + SHADE(700, 0.45) + tag("ZERO INK", k - 4, 1700, LIME); }
  const up = end ? 0 : l < 12 ? Math.sin((Math.PI * (l + 6)) / 18) * 0.9 : 0, land = !end && l >= 12 && l < 22 ? Math.sin((Math.PI * (l - 12)) / 10) : 0;
  const push = end ? 1.06 - 0.04 * clamp(l / len) : l < 24 ? 1.02 + 0.02 * clamp(l / 24) : 1.04 + 0.16 * BZ.io(clamp((l - 24) / 10));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 0, x1: 0 }], end ? 540 : 360, end ? 1100 : 1420);
  let s = stadium(l, "nbH") + glow(540, 900, 520, 420, 0.4, "#ffd98a", "h") + siuuu(l, up, { land });
  if (!end && l >= 36) s += magnifier(lerp(180, 330, clamp((l - 36) / 12)), 1480, 0.75);
  return c.open + s + dust(l, 14) + c.close + SHADE(700, 0.45); }

// ---------- 1 · "on purpose": vira os braços mostrando os dois lados, olhando para a câmera ----------
function shPurpose(l, len) { const c = camBlock(l, len, [{ s0: 1.02, s1: 1.12 }], 540, 1150), u = BZ.io(clamp(l / 14)), rot = Math.sin(l * 0.35);
  const F = face(C.cr7, { mouth: "smile", brow: 0.6, look: [0, 4] }, l, { s: 3.0, hy: 860, armL: [lerp(30, 95, u), lerp(6, 20 + 20 * rot, u)], armR: [lerp(30, 95, u), lerp(6, 20 - 20 * rot, u)], handL: "open", handR: "open" });
  return c.open + night("nbP", "#2a3a6a", "#05060e") + glow(540, 1000, 540, 540, 0.35, "#cfe4ff", "p") + F.svg + c.close + SHADE(700, 0.45) + tag("ON PURPOSE", l - 2, 1720, LIME); }

// ---------- 2 · doador de sangue: bolsa estilizada enchendo + coração pulsando ----------
function shBlood(l, len) { const kc = 22, c = l < kc ? camBlock(l, kc, [{ s0: 1.1, s1: 1.04 }], 540, 1050) : camBlock(l - kc, len - kc, [{ s0: 1.55, s1: 1.65 }], 800, 820), fill = clamp(l / (len - 6)), beat = 1 + 0.08 * Math.max(0, Math.sin(l * 0.55));
  let s = night("nbB", "#5a0a1a", "#0a0204") + glow(540, 1000, 560, 560, 0.4, "#ff6a7a", "b");
  s += `<g transform="translate(420 1050)"><rect x="-190" y="-300" width="380" height="560" rx="70" fill="#f4f4f0" fill-opacity="0.92" stroke="#c8ccd4" stroke-width="10"/><clipPath id="bagC"><rect x="-180" y="-290" width="360" height="540" rx="64"/></clipPath>` +
    `<g clip-path="url(#bagC)"><rect x="-200" y="${f2(250 - 540 * fill)}" width="400" height="600" fill="${RED}"/><path d="M-200,${f2(250 - 540 * fill)} q50,${f2(-14 * Math.sin(l * 0.4))} 100,0 t100,0 t100,0 t100,0" fill="${RED}"/></g>` +
    `<rect x="-24" y="-370" width="48" height="80" rx="10" fill="#c8ccd4"/><path d="M0,-370 Q0,-470 160,-520" stroke="#c8ccd4" stroke-width="16" fill="none"/></g>`;
  s += `<g transform="translate(800 820) scale(${f2(beat)})"><path d="M0,60 C-160,-40 -120,-170 -30,-150 C0,-145 0,-120 0,-110 C0,-120 0,-145 30,-150 C120,-170 160,-40 0,60 Z" transform="scale(1.4)" fill="${RED}" stroke="#7a0412" stroke-width="8"/></g>`;
  for (let i = 0; i < 4; i++) { const p = ((l * 0.05 + i / 4) % 1); s += `<path d="M${f2(420 + 40 * Math.sin(i))},${f2(500 + 600 * p)} q-14,30 0,44 q14,-14 0,-44" fill="${RED}" fill-opacity="${f2(1 - p)}"/>`; }
  return c.open + s + c.close + SHADE(700, 0.45) + tag("BLOOD DONOR", l - 2, 1720, "#ff8a96"); }

// ---------- 3 · tatuagem nova = meses sem doar: a máquina de tatuar riscada → calendário com os meses riscados ----------
function shMonths(l, len, kM) {
  if (l < kM) { const c = camBlock(l, kM, [{ s0: 1.15, s1: 1.05 }], 540, 1050), buzz = 4 * Math.sin(l * 2.1), x = BZ.io(clamp((l - 18) / 10));
    let s = night("nbT", "#0e6a6a", "#02181a") + glow(540, 1000, 520, 520, 0.4, "#8af0e0", "t");
    s += `<g transform="translate(${f2(540 + buzz)} 1000) rotate(-30)"><rect x="-70" y="-300" width="140" height="380" rx="40" fill="#2a2d34" stroke="#5a5f6a" stroke-width="10"/><rect x="-40" y="-240" width="80" height="120" rx="14" fill="#8a4ad0"/><rect x="-26" y="80" width="52" height="150" rx="12" fill="#c8ccd4"/><path d="M0,230 L0,330" stroke="#c8ccd4" stroke-width="10"/></g>`;
    s += `<path d="M260,720 L${f2(260 + 560 * x)},${f2(720 + 560 * x)}" stroke="#e0261c" stroke-width="56" stroke-linecap="round"/><path d="M820,720 L${f2(820 - 560 * x)},${f2(720 + 560 * x)}" stroke="#e0261c" stroke-width="56" stroke-linecap="round"/>`;
    return c.open + s + c.close + SHADE(700, 0.45) + tag("FRESH TATTOO", l - 2, 1720, "#c8a0ff"); }
  const k = l - kM, c = camBlock(k, len - kM, [{ s0: 1.0, s1: 1.1 }], 540, 1080), m = Math.min(6, Math.floor(k / 6));
  let s = night("nbM", "#1a3a5a", "#04080e") + `<g transform="translate(540 1080)"><rect x="-400" y="-360" width="800" height="720" rx="24" fill="#f4f4f0"/><rect x="-400" y="-360" width="800" height="130" rx="24" fill="${RED}"/><text y="-270" font-family="Barlow Condensed" font-weight="800" font-size="80" text-anchor="middle" fill="#fff">NO DONATING</text>`;
  ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"].forEach((mo, i) => { const x = -250 + (i % 3) * 250, y = -60 + Math.floor(i / 3) * 220;
    s += `<rect x="${x - 100}" y="${y - 80}" width="200" height="160" rx="14" fill="#e8eef2"/><text x="${x}" y="${y + 20}" font-family="Barlow Condensed" font-weight="800" font-size="64" text-anchor="middle" fill="#1a1a20">${mo}</text>` +
      (i < m ? `<path d="M${x - 70},${y - 50} L${x + 70},${y + 50} M${x + 70},${y - 50} L${x - 70},${y + 50}" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>` : ""); });
  s += `</g>`;
  return c.open + s + c.close + SHADE(700, 0.45) + tag("WAIT MONTHS", k - 2, 1720, LIME); }

const S = { p: q(SEG[1][0]) - 2, b: q(SEG[2][0]) - 2, m: q(SEG[3][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.p) { sc = shHook(f, S.p); if (f < 48) tx = textStatic("WHY RONALDO", 99, { size: 130, y: 370, maxW: 900 }) + textStatic("HAS NO INK", 99, { size: 130, y: 370 + 124, maxW: 900 }) + textStatic("HAS NO", 1, { size: 130, y: 370 + 124, maxW: 900 }).replace(/HAS/, ""); }
  else if (f < S.b) sc = shPurpose(f - S.p, S.b - S.p);
  else if (f < S.m) sc = shBlood(f - S.b, S.m - S.b);
  else if (f < S.end) sc = shMonths(f - S.m, S.end - S.m, q(T_MONTHS) - S.m);
  else { const l = f - S.end, kc = 40; sc = l < kc ? shPurpose(l, kc).replace(/<g transform="translate\(540 1720\)[\s\S]*$/, "") : shHook(l - kc, N - S.end - kc, { end: true }); }   // volta ao SIUUU do quadro 0 (loop)
  if (f < S.end && f >= S.p) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("CLASSY|OR NOT?", 1, l, { size: 130, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.12"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
