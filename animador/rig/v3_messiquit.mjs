// Football Mythos · #21 "Messi quit Argentina. He was sure." — PRINCIPAL (~36,6 s, loop)
// Final da Copa América Centenario (26/06/2016): Messi perde o pênalti; terceira final perdida em três anos; na zona mista diz
// "For me, the national team is over" (tradução mais repetida); campanha "No te vayas, Lio" (Obelisco sob chuva, 02/07/2016);
// volta semanas depois (12/08/2016); 18/12/2022: converte o pênalti na disputa da final e ergue a taça (genérica, com o bisht, como no #115).
// Quadro 0 adaptado ao brief de 14/12 (regra 1: rosto do astro): Messi de 2016 de frente, cabisbaixo, com a camisa 10 largada no banco à frente.
// Sem escudo nem patrocinador. v1 (16/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, trophy, confetti, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { TEENAVY } from "./kits5.mjs";
import { player } from "./chars.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Messi quit Argentina. He was sure.", "June 2016. Another final. Penalties. Messi steps up… and misses.", "Argentina lose. His third lost final in three years.",
  "Minutes later, he says it. “For me, the national team is over.”", "Argentina begs. Signs across Buenos Aires. Fans in the rain: “Don't go, Lio.”", "Weeks later, he changes his mind.",
  "December 18th, 2022. A World Cup final. Penalties again. This time… he scores.", "And he lifts the trophy he almost walked away from.", "Were you watching? Greatest comeback ever… or destiny?"];
export const PLAN = [[0.08, 2.63], [2.95, 7.74], [8.06, 11.84], [12.16, 15.82], [16.14, 21.54], [21.86, 23.74], [24.61, 30.21], [30.53, 33.13], [33.7, 35.92]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messiquit, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messiquit; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 16/12)
const T_SURE = 1.79, T_ANOTHER = 4.45, T_PEN = 5.35, T_STEPS = 6.15, T_MISS = 7.28, T_LOSE = 8.79, T_THIRD = 9.63, T_FINAL3 = 10.43, T_FORME = 13.41,
  T_SIGNS = 17.47, T_FANS = 19.31, T_DONT = 20.43, T_FINAL22 = 26.48, T_PEN22 = 27.51, T_THIS = 28.61, T_SCORES = 29.59, T_ALMOST = 31.79;
export const FRZ = 12;
const kFRZ = q(T_SCORES) + 5;
const kDARK = q(SEG[5][1]) + 1, kDARKe = q(SEG[6][0]) - 2;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: kFRZ, silence: [kDARK, kDARKe] };
export const FREEZE = [];
export const HOLDS = [[kDARK, kDARKe], [kFRZ, kFRZ + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p21_quit");
const M16J = player(TEENAVY, { skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } });
const lerp = (a, b, u) => a + (b - a) * u;
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);
const cam3 = (l, len, cuts, mv, cx, cy) => { let i = 0; while (i < cuts.length && l >= cuts[i]) i++; const a = i ? cuts[i - 1] : 0, b = i < cuts.length ? cuts[i] : len; const m = mv[i]; return camBlock(l - a, b - a, [m], m.cx ?? cx, m.cy ?? cy); };
const GOLD = "#e0b24a", GOLD2 = "#fff0b8", GOLDD = "#8a6420", SKY = "#75aadb";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(2100 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

const HL = [99, 2, 4, 6, 99, 4, 7, 4, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b && !(f >= kDARK && f < kDARKe)) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: i === 4 || i === 6 ? 66 : 74, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }),
    top: hy - 230 * k, k, cx, hy }; }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const night = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const flashes = (l, n = 10, seed = 3) => { let s = ""; for (let i = 0; i < n; i++) { const R = rng(seed * 100 + i), per = 18 + Math.floor(R() * 20), ph = Math.floor(R() * per), t = (l + ph) % per;
  if (t < 6) s += `<circle cx="${f2(R() * 1080)}" cy="${f2(500 + R() * 900)}" r="${f2(16 + 40 * (1 - t / 6))}" fill="#fff6e0" fill-opacity="${f2(0.7 * (1 - t / 6))}"/>`; } return s; };

// a camisa 10 largada no banco (de costas: listras e o 10), num vestiário escuro com um facho de luz
function shirt(cx, cy, s, rot = 0, o = {}) { const T = `translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(s)})`;
  const body = "M-230,-260 L-110,-300 Q0,-270 110,-300 L230,-260 L380,-120 L300,-20 L230,-80 L240,300 Q0,330 -240,300 L-230,-80 L-300,-20 L-380,-120 Z";
  let g = `<clipPath id="shC${o.id ?? ""}"><path d="${body}"/></clipPath><path d="${body}" fill="#f6f6f3"/><g clip-path="url(#shC${o.id ?? ""})">` + [-300, -180, -60, 60, 180, 300].map((x) => `<rect x="${x - 30}" y="-320" width="60" height="660" fill="${SKY}"/>`).join("") +
    `<path d="M-240,40 Q0,90 240,30 M-200,180 Q20,140 230,200" stroke="#8a9aaa" stroke-width="10" fill="none" stroke-opacity="0.45"/></g>` +
    `<path d="${body}" fill="none" stroke="#3a4a5a" stroke-width="10" stroke-linejoin="round"/><path d="M-110,-300 Q0,-250 110,-300" stroke="#1b1d22" stroke-width="16" fill="none"/>` +
    `<text x="0" y="150" font-family="Barlow Condensed" font-weight="800" font-size="300" text-anchor="middle" fill="#1b1d22">10</text>`;
  return `<g transform="${T}">${g}</g>`; }
function locker(l, flick = 1) { let s = `<rect width="1080" height="1920" fill="#0a0c14"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${i * 190 - 30}" y="260" width="170" height="1060" rx="8" fill="#141a2a" stroke="#05070c" stroke-width="8"/><rect x="${i * 190 + 10}" y="320" width="90" height="10" fill="#2a3450"/><rect x="${i * 190 + 10}" y="350" width="90" height="10" fill="#2a3450"/>`).join("");
  s += `<path d="M420,0 L660,0 L980,1920 L100,1920 Z" fill="#9ac8ff" fill-opacity="${f2(0.13 * flick)}"/>` + glow(540, 1400, 520, 260, 0.35 * flick, "#cfe4ff", "lk");
  s += `<rect x="40" y="1330" width="1000" height="60" rx="10" fill="#7a4a24"/><rect x="40" y="1380" width="1000" height="16" fill="#4a2a10"/><rect x="120" y="1396" width="40" height="400" fill="#2a1a0a"/><rect x="920" y="1396" width="40" height="400" fill="#2a1a0a"/>`;
  return s; }
const benchShirt = (l, o = {}) => shirt(540 + (o.dx ?? 0), 1240 + (o.dy ?? 0), o.s ?? 1.25, -4 + (o.rot ?? 0), { id: o.id });

// ---------- 0 · gancho = capa: Messi 2016 cabisbaixo, a camisa 10 no banco à frente. Muda a cada 0,5 s; corte (2 s) para a camisa ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 48) { const k = l - 48, c = camBlock(k, len - 48, [{ s0: 1.18, s1: 1.08 }], 540, 1300);
    return c.open + locker(l, 0.8 + 0.2 * Math.sin(k * 0.4)) + benchShirt(l, { id: "b" }) + dust(l, 14, "#cfe4ff") + c.close + SHADE(700, 0.45); }
  const push = end ? 1.08 - 0.06 * clamp(l / len) : 1.02 + 0.03 * clamp(l / 24) + 0.04 * BZ.io(clamp((l - 24) / 12));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 5 * Math.sin(l * 0.13), x1: 5 * Math.sin(l * 0.13) }], 540, 1150);
  const down = end ? 0.7 : BZ.io(clamp((l - 12) / 10)) * 0.7, closed = !end && l >= 24 && l < 40;
  const flick = !end && l >= 36 && l < 44 ? 0.4 + 0.6 * ((l % 4) < 2 ? 1 : 0) : 1;
  const F = face(M16J, { mouth: "sad", eyes: closed ? "closed" : undefined, brow: -0.7, look: [0, lerp(0, 14, down)] }, l, { s: 3.2, hy: 700 + 30 * down, rot: -4 * down });
  return c.open + locker(l, flick) + F.svg + `<rect y="1300" width="1080" height="620" fill="#000" fill-opacity="0.25"/>` + benchShirt(l, { dy: 400, dx: 120, s: 0.8, rot: -10, id: "h" }) + c.close + SHADE(700, 0.45); }

// ---------- 1 · junho de 2016: caminhada até a marca → rosto tenso → corrida → a bola por cima do travessão ----------
const CHI = ["#c8102e", "#f4f4f0", "#c8102e", SKY, "#1d3f94"];
function pitchNight(l, seed = 16, cols = CHI, y0 = 460, h = 620) { return night("nbP" + seed, "#1a2550", "#04050c") + `<rect y="${y0 - 30}" width="1080" height="${h + 60}" fill="#101522"/>` + crowd(-20, y0, 1120, h, cols, seed, l, 0.3, 10, 28) + floodlights(l, y0 - 110, 4, 0.9) +
  `<rect y="${y0 + h}" width="1080" height="${1920 - y0 - h}" fill="#2f7a33"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${y0 + h + i * 120}" width="1080" height="60" fill="#3a8a3c" fill-opacity="0.5"/>`).join(""); }
function goal(cx, cy, w, h, l, ripple = 0) { let s = `<rect x="${cx - w / 2}" y="${cy - h}" width="${w}" height="${h}" fill="#dfe6ec" fill-opacity="0.08"/>`;
  for (let i = 0; i <= 16; i++) { const x = cx - w / 2 + (w * i) / 16, b = ripple * 30 * Math.sin((i / 16) * Math.PI); s += `<path d="M${f2(x)},${cy - h} Q${f2(x)},${f2(cy - h / 2 - b)} ${f2(x)},${cy}" stroke="#e8eef4" stroke-width="3" stroke-opacity="0.45" fill="none"/>`; }
  for (let j = 0; j <= 8; j++) { const y = cy - h + (h * j) / 8; s += `<path d="M${cx - w / 2},${f2(y)} Q${cx},${f2(y - ripple * 40 * Math.sin((j / 8) * Math.PI))} ${cx + w / 2},${f2(y)}" stroke="#e8eef4" stroke-width="3" stroke-opacity="0.45" fill="none"/>`; }
  return s + `<path d="M${cx - w / 2},${cy} L${cx - w / 2},${cy - h} L${cx + w / 2},${cy - h} L${cx + w / 2},${cy}" stroke="#f8f8f6" stroke-width="${f2(w / 70)}" fill="none"/>`; }
function shMiss(l, len, ks) { const [kA, kP, kS, kM] = ks;
  if (l < kA) { const c = camBlock(l, kA, [{ s0: 1.0, s1: 1.07 }], 540, 1200), u = l / kA; // caminhada até a marca, de costas
    let s = pitchNight(l) + goal(540, 1180, 640, 220, l) + whoV("front", { armL: [40, 30], armR: [40, 30], handL: "open", handR: "open", face: { mouth: "press" } }, C.gk16, 540, 1180 + 10, 0.42);
    s += bola(540, 1330, 22) + whoV("back", { armL: [14 + 10 * Math.sin(l * 0.4), 10], armR: [14 - 10 * Math.sin(l * 0.4), 10] }, C.m16, lerp(380, 470, u), 2760 - 10 * Math.abs(Math.sin(l * 0.4)), 1.6);
    return c.open + s + c.close + SHADE(700, 0.45) + tag("JUNE 2016", l - 2, 1720); }
  if (l < kS) { const k = l - kA, c = cam2(k, kS - kA, kP - kA, { s0: 1.0, s1: 1.05 }, { s0: 1.2, s1: 1.27 }, 540, 1050); // rosto tenso; "penalties"
    const F = face(C.m16, { mouth: "press", brow: -0.4 - 0.3 * Math.sin(k * 0.2), look: [0, -4] }, l, { s: 3.0, hy: 880, rot: 2 * Math.sin(k * 0.15) });
    let s = pitchNight(l, 17, CHI, 380, 700) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.25"/>` + F.svg;
    return c.open + s + flashes(l, 6, 4) + c.close + SHADE(700, 0.45) + (k >= kP - kA ? tag("PENALTIES", k - (kP - kA), 1640, "#ff6a5a") : tag("ANOTHER FINAL", k - 2)); }
  if (l < kM) { const k = l - kS, u = clamp(k / (kM - kS)), c = camBlock(k, kM - kS, [{ s0: 1.05, s1: 1.18 }], 540, 1300); // corrida e chute
    let s = pitchNight(l) + goal(540, 1180, 640, 220, l) + whoV("front", { armL: [40 + 30 * u, 30], armR: [40 + 30 * u, 30], handL: "open", handR: "open", face: { mouth: "press" } }, C.gk16, 540 - 60 * u, 1190, 0.42);
    const kick = u > 0.82, bx = 540, by = kick ? 1330 - 700 * (u - 0.82) / 0.18 : 1330;
    s += bola(bx, by, kick ? 24 - 8 * (u - 0.82) / 0.18 : 24, { ang: kick ? k * 40 : 0 }) + whoV("back", { armL: [30 + 30 * Math.sin(k * 0.6), 20], armR: [30 - 30 * Math.sin(k * 0.6), 20] }, C.m16, lerp(380, 500, u), lerp(2820, 2720, u) - 14 * Math.abs(Math.sin(k * 0.6)), lerp(1.6, 1.7, u));
    return c.open + s + c.close + SHADE(700, 0.45); }
  const k = l - kM, c = camBlock(k, len - kM, [{ s0: 1.25, s1: 1.15 }], 540, 900); // a bola por cima do travessão
  let s = night("nbM", "#1a2550", "#04050c") + crowd(-20, 300, 1120, 700, CHI, 18, l, 0.2, 12, 34) + `<rect y="1000" width="1080" height="920" fill="#2f7a33"/>` + goal(540, 1300, 1000, 480, l);
  s += bola(540 + 60 * Math.min(k, 20) / 20, 760 - k * 26, 40, { ang: k * 30 });
  return c.open + s + c.close + SHADE(700, 0.45) + tag("MISSED", k - 2, 1640, "#ff6a5a"); }

// ---------- 2 · três medalhas de prata caindo na mesa: 2014 · 2015 · 2016 ----------
function medal(cx, cy, s, year, k) { const fall = clamp(k / 6), y = cy - 700 * (1 - BZ.in(fall)), sq = k >= 6 && k < 10 ? 1 - 0.12 * Math.sin(((k - 6) / 4) * Math.PI) : 1;
  if (k < 0) return "";
  return `<g transform="translate(${f2(cx)} ${f2(y)}) scale(${f2(s)} ${f2(s * sq)})"><path d="M-60,-330 L-20,-90 L20,-90 L60,-330 Z" fill="${SKY}"/><path d="M-20,-330 L0,-90 L20,-330 Z" fill="#f6f6f3"/>` +
    `<circle r="130" fill="#c9ced6" stroke="#7d8691" stroke-width="12"/><circle r="96" fill="none" stroke="#e8ecf2" stroke-width="6"/><path d="M-60,-80 Q-20,-110 40,-90" stroke="#fff" stroke-width="12" stroke-opacity="0.6" fill="none"/>` +
    `<text y="26" font-family="Barlow Condensed" font-weight="800" font-size="78" text-anchor="middle" fill="#4a525e">${year}</text></g>`; }
function shMedals(l, len, ks) { const c = cam3(l, len, [ks[2] + 2, ks[3]], [{ s0: 1.0, s1: 1.05 }, { s0: 1.7, s1: 1.8, cx: 850, cy: 1230 }, { s0: 1.2, s1: 1.28 }], 540, 1200);
  let s = night("nbMd", "#2a2a3a", "#06060a") + glow(540, 1150, 560, 300, 0.4, "#cfe4ff", "md") + `<rect y="1300" width="1080" height="620" fill="#3a2414"/><rect y="1300" width="1080" height="16" fill="#5a3a20"/>`;
  s += medal(230, 1230, 0.95, "2014", l - ks[0]) + medal(540, 1250, 0.95, "2015", l - ks[1]) + medal(850, 1230, 0.95, "2016", l - ks[2]);
  return c.open + s + dust(l, 12, "#cfe4ff") + c.close + SHADE(700, 0.45) + (l >= ks[3] ? tag("3 FINALS. 3 YEARS.", l - ks[3], 1700, "#ff6a5a") : ""); }

// ---------- 3 · zona mista: cabeça baixa, microfones à frente, flashes ----------
function mics(l) { return [[300, "#c8202a"], [440, "#1d5fd0"], [600, "#e8b400"], [760, "#2a9a4a"]].map(([x, col], i) => { const y = 1800 + 20 * Math.sin(l * 0.1 + i), Y = 260;
  return `<path d="M${x},${y} L${540 + (x - 540) * 0.3},${1200 + Y + 10 * Math.sin(l * 0.12 + i)}" stroke="#1a1a1e" stroke-width="18"/><rect x="${f2(540 + (x - 540) * 0.3 - 40)}" y="${f2(1100 + Y + 10 * Math.sin(l * 0.12 + i))}" width="80" height="80" rx="10" fill="${col}"/><ellipse cx="${f2(540 + (x - 540) * 0.3)}" cy="${f2(1080 + Y + 10 * Math.sin(l * 0.12 + i))}" rx="40" ry="46" fill="#2a2a30"/>`; }).join(""); }
function shPress(l, len, kF) { const c = cam3(l, len, [kF, kF + 30], [{ s0: 1.0, s1: 1.05 }, { s0: 1.5, s1: 1.58, cy: 900 }, { s0: 1.12, s1: 1.18, x0: -60, x1: -40, cy: 1200 }], 540, 1000);
  const F = face(C.m16, { mouth: l >= kF ? ((l % 9) < 4 ? "o" : "sad") : "sad", brow: -0.8, look: [0, 12] }, l, { s: 3.2, hy: 840, rot: -3 });
  let s = `<rect width="1080" height="1920" fill="#10182a"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140}" y="0" width="120" height="1920" fill="#16203a"/>`).join("") + glow(540, 900, 500, 500, 0.25, "#cfe4ff", "pr") + F.svg + mics(l);
  return c.open + s + flashes(l, 12, 9) + c.close + SHADE(700, 0.45); }

// ---------- 4 · Buenos Aires sob chuva: o Obelisco → cartazes → torcedores de guarda-chuva ----------
function rain(l, n = 90, op = 0.5) { let s = ""; for (let i = 0; i < n; i++) { const R = rng(4100 + i), x = R() * 1180 - 50, sp = 60 + R() * 40, y = ((R() * 2100 + l * sp) % 2100) - 100; s += `<path d="M${f2(x)},${f2(y)} l-14,60" stroke="#cfe0f4" stroke-width="3" stroke-opacity="${f2(op)}"/>`; } return s; }
function umbrella(cx, cy, s, col, l, i) { const b = 6 * Math.sin(l * 0.2 + i); return `<g transform="translate(${f2(cx)} ${f2(cy + b)}) scale(${s})"><path d="M-160,0 Q0,-150 160,0 Q120,-20 80,0 Q40,-20 0,0 Q-40,-20 -80,0 Q-120,-20 -160,0 Z" fill="${col}" stroke="#0a0a10" stroke-width="6"/><path d="M0,0 L0,190 Q0,214 -22,210" stroke="#1a1a20" stroke-width="8" fill="none"/>` +
  `<ellipse cx="0" cy="70" rx="44" ry="50" fill="#2a2228"/><path d="M-80,280 Q-70,120 0,120 Q70,120 80,280 Z" fill="#1a2030"/></g>`; }
const banner = (cx, cy, s, rot, l) => `<g transform="translate(${f2(cx)} ${f2(cy + 4 * Math.sin(l * 0.15))}) rotate(${f2(rot)}) scale(${s})"><rect x="-300" y="-80" width="600" height="160" rx="6" fill="#f6f6f3" stroke="${SKY}" stroke-width="16"/><text y="-6" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="#1d3f94">NO TE VAYAS,</text><text y="62" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${SKY}">LIO</text></g>`;
function shRain(l, len, ks) { const [kS, kF, kD] = ks;
  if (l < kS) { const c = camBlock(l, kS, [{ s0: 1.0, s1: 1.08 }], 540, 900);
    let s = `<linearGradient id="skR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16305e"/><stop offset="1" stop-color="#3a6aa8"/></linearGradient><rect width="1080" height="1920" fill="url(#skR)"/>`;
    s += `<path d="M540,260 L580,340 L610,1500 L470,1500 L500,340 Z" fill="#e8e6de" stroke="#8a8a84" stroke-width="8"/><path d="M540,260 L580,340 L500,340 Z" fill="#c8c6be"/><rect x="0" y="1500" width="1080" height="420" fill="#2a2e38"/><rect y="1500" width="1080" height="10" fill="#8a96aa" fill-opacity="0.6"/>`;
    for (let i = 0; i < 9; i++) s += umbrella(60 + i * 120, 1580 + (i % 2) * 70, 0.55, [SKY, "#f6f6f3", "#1d3f94", SKY, "#c8102e", "#f6f6f3", SKY, "#e8b400", "#1d3f94"][i], l, i);
    return c.open + s + rain(l) + c.close + SHADE(700, 0.45) + tag("BUENOS AIRES", l - 2, 1820); }
  if (l < kF) { const k = l - kS, c = camBlock(k, kF - kS, [{ s0: 1.12, s1: 1.0, x0: -30, x1: 30 }], 540, 1100); // cartazes no muro molhado
    let s = `<rect width="1080" height="1920" fill="#8a3a26"/>` + Array.from({ length: 28 }, (_, i) => `<rect x="${(i % 2) * 60 - 60}" y="${i * 70}" width="1200" height="6" fill="#5a2216"/>`).join("") + `<rect width="1080" height="1920" fill="#1d3a6a" fill-opacity="0.25"/>`;
    [[300, 900, -4], [780, 1000, 3], [420, 1320, 2], [820, 1420, -3]].forEach(([x, y, r], i) => { if (k >= i * 6) s += banner(x, y, 0.8 + 0.2 * BZ.out(clamp((k - i * 6) / 6)), r, l); });
    return c.open + s + rain(l, 70, 0.4) + c.close + SHADE(700, 0.45); }
  const k = l - kF, c = cam2(k, len - kF, kD - kF, { s0: 1.0, s1: 1.06 }, { s0: 1.25, s1: 1.32, x0: 0, x1: 0 }, 540, 1150); // torcedores sob a chuva com a faixa
  let s = `<rect width="1080" height="1920" fill="#1a3a6e"/>` + glow(540, 700, 520, 300, 0.3, "#cfe4ff", "rn");
  for (let i = 0; i < 6; i++) s += umbrella(120 + i * 170, 980 + (i % 2) * 90, 1.0, [SKY, "#c8102e", "#f6f6f3", "#1d3f94", "#e8b400", SKY][i], l, i);
  s += `<rect y="1380" width="1080" height="540" fill="#1a1e28"/>` + banner(540, 1330, 1.3, -2, l);
  return c.open + s + rain(l, 110, 0.55) + c.close + SHADE(700, 0.45); }

// ---------- 5 · semanas depois: uma mão pega a camisa 10 do banco (o objeto do quadro 0) → escuro e silêncio ----------
function shBack(l, len, kDk) { if (l >= kDk) { const k = l - kDk, fade = clamp(1 - k / 6); return `<rect width="1080" height="1920" fill="#000"/>` + (fade > 0 ? `<g opacity="${f2(fade)}">` + locker(0, 0.3) + `</g>` : ""); }
  const c = camBlock(l, kDk, [{ s0: 1.0, s1: 1.16 }], 540, 1250), u = BZ.io(clamp((l - 10) / 26));
  let s = locker(l, 1) + benchShirt(l, { dy: -360 * u, rot: 6 * u, id: "r" });
  const hx = 900 - 280 * clamp(l / 12), hy = 1000 - 360 * u;
  s += `<path d="M1200,${f2(hy - 150)} L${f2(hx + 80)},${f2(hy - 40)} Q${f2(hx)},${f2(hy - 50)} ${f2(hx - 30)},${f2(hy)} Q${f2(hx)},${f2(hy + 50)} ${f2(hx + 80)},${f2(hy + 40)} L1200,${f2(hy + 120)} Z" fill="#d9a882" stroke="#6a4a32" stroke-width="8"/>`;
  return c.open + s + c.close + SHADE(700, 0.45) + tag("AUGUST 2016", l - 4, 1720, "#b8f135"); }

// ---------- 6 · 18/12/2022: Lusail, Messi de costas na marca → goleiro → rosto → o chute rasteiro e a rede (congela) ----------
const ARGC = [SKY, "#f6f6f3", SKY, "#f2c94c", "#1d3f94"];
function shScore(l, len, ks, kF) { const [kG, kFace, kShot] = ks;
  if (l < kG) { const c = camBlock(l, kG, [{ s0: 1.0, s1: 1.08 }], 540, 1200);
    let s = pitchNight(l, 22, ARGC) + goal(540, 1180, 640, 220, l) + whoV("front", { armL: [40, 30], armR: [40, 30], handL: "open", handR: "open", face: { mouth: "press" } }, C.gk22, 540, 1190, 0.42);
    s += bola(540, 1330, 22) + whoV("back", { armL: [12, 10], armR: [12, 10] }, C.m22, 450, 2760, 1.6);
    return c.open + s + c.close + SHADE(700, 0.45) + tag("DEC 18, 2022", l - 2, 1720, "#b8f135"); }
  if (l < kFace) { const k = l - kG, c = camBlock(k, kFace - kG, [{ s0: 1.08, s1: 1.0 }], 540, 1000); // goleiro balançando os braços
    const sw = Math.sin(k * 0.35);
    let s = pitchNight(l, 23, ARGC, 300, 700) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.2"/>` + goal(540, 1700, 1300, 900, l);
    s += whoV("front", { armL: [70 + 30 * sw, 20], armR: [70 - 30 * sw, 20], handL: "open", handR: "open", face: { mouth: "o", brow: 0.3 } }, C.gk22, 540 + 40 * sw, 1680 + 700 * 1.0 - 700, 1.0);
    return c.open + s + c.close + SHADE(700, 0.45) + tag("PENALTIES AGAIN", k - 2, 1720); }
  if (l < kShot) { const k = l - kFace, c = camBlock(k, kShot - kFace, [{ s0: 1.04, s1: 1.16 }], 540, 1000); // o rosto calmo
    const F = face(C.m22, { mouth: "press", brow: 0.0, look: [0, -4] }, l, { s: 3.2, hy: 880 });
    return c.open + pitchNight(l, 24, ARGC, 380, 700) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.25"/>` + F.svg + c.close + SHADE(700, 0.45) + tag("THIS TIME…", k - 2, 1640, GOLD); }
  const k0 = l - kShot, frz = l >= kF && l < kF + FRZ, k = frz ? kF - kShot : l >= kF + FRZ ? k0 - FRZ : k0; // rede
  const c = camBlock(k, 30, [{ s0: 1.0, s1: 1.1 }], 540, 1100), bu = clamp(k / 4), rip = k >= 4 ? Math.exp(-(k - 4) / 10) * Math.abs(Math.cos((k - 4) * 0.5)) : 0;
  let s = night("nbN", "#1a2550", "#04050c") + crowd(-20, 260, 1120, 640, ARGC, 25, l, k >= 4 ? 1.5 : 0.3, 12, 34) + `<rect y="900" width="1080" height="1020" fill="#2f7a33"/>` + goal(540, 1500, 1100, 700, l, rip);
  s += bola(lerp(300, 780, bu), lerp(1600, 1420, bu), lerp(60, 44, bu), { ang: k * 30 });
  if (k >= 4) s += confetti(l, [SKY, "#f6f6f3", "#f2c94c"], 26, 60, 1.2);
  return c.open + s + (frz ? `<rect width="1080" height="1920" fill="#ffc84a" fill-opacity="${f2(0.14 * (1 - (l - kF) / FRZ))}"/>` : "") + c.close + SHADE(700, 0.45) + (k >= 4 ? tag("SCORED", k - 4, 1720, "#b8f135") : ""); }

// ---------- 7 · a taça que ele quase largou (com o bisht, como foi) ----------
function bisht(F) { const k = F.k, cx = F.cx, y0 = F.hy + 400 * k, P = (x, y) => `${f2(cx + x * k)},${f2(y0 + y * k)}`, sw = 10 * Math.sin(FR * 0.11) * k; let s = "";
  for (const sg of [-1, 1]) { s += `<path d="M${P(sg * 110, -20)} Q${P(sg * 260, -40)} ${P(sg * 420, 90)} L${f2(cx + sg * 500 * k + sw)},${f2(y0 + 1700 * k)} L${f2(cx + sg * 175 * k + sw * 0.5)},${f2(y0 + 1700 * k)} Q${P(sg * 150, 600)} ${P(sg * 95, 60)} Z" fill="#08080a" fill-opacity="0.84"/>`;
    const e = `M${P(sg * 110, -20)} Q${P(sg * 80, 40)} ${P(sg * 95, 60)} Q${P(sg * 150, 600)} ${f2(cx + sg * 175 * k + sw * 0.5)},${f2(y0 + 1700 * k)}`;
    s += `<path d="${e}" stroke="${GOLDD}" stroke-width="${f2(44 * k)}" fill="none"/><path d="${e}" stroke="${GOLD}" stroke-width="${f2(32 * k)}" fill="none"/><path d="${e}" stroke="${GOLD2}" stroke-width="${f2(6 * k)}" fill="none" stroke-dasharray="${f2(10 * k)} ${f2(16 * k)}"/>`; }
  return s; }
function shLift(l, len, kA) { const c = cam2(l, len, kA, { s0: 1.0, s1: 1.05 }, { s0: 1.22, s1: 1.3, x0: 0, x1: 0 }, 540, 980), up = BZ.out(clamp(l / 14));
  const armA = lerp(70, 182, up), el = lerp(60, 14, up), F = face(C.m22, { mouth: "grin", eyes: l > kA ? "happy" : undefined, brow: 0.8, look: [0, -10 * up] }, l, { s: 2.9, hy: 1080, armL: [armA, el], armR: [armA, el], handL: "fist", handR: "fist" });
  let s = night("nbL", "#2a2f5a", "#06070f") + crowd(-20, 520, 1120, 640, ARGC, 115, l, 0.9, 10, 30) + `<rect y="1160" width="1080" height="760" fill="#0a0c16" fill-opacity="0.55"/>` + glow(540, 760, 520, 360, 0.55, "#ffd98a", "lf") + flashes(l);
  s += F.svg + bisht(F); const ty = lerp(F.hy + 520 * F.k, F.hy - 440 * F.k, BZ.io(up)); s += glow(540, ty - 90 * F.k, 260 * F.k, 260 * F.k, 0.6, "#ffd98a", "tr") + trophy(540, ty, 1.5 * F.k, "#f2c94c", "#fff6c8", "#9a7420");
  s += confetti(l, [SKY, "#f6f6f3", "#f2c94c"], 115, 80, 1);
  return c.open + s + c.close + SHADE(700, 0.45) + tag("WORLD CHAMPION", l - 6, 1700, GOLD); }

const HOOK = ["MESSI QUIT|ARGENTINA", 1, 2];
const S = { miss: q(SEG[1][0]) - 2, med: q(SEG[2][0]) - 2, press: q(SEG[3][0]) - 2, rain: q(SEG[4][0]) - 2, back: q(SEG[5][0]) - 2, score: kDARKe, lift: q(SEG[7][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.miss) { sc = shHook(f, S.miss); if (f < 48) tx = textStatic("MESSI QUIT", 1, { size: 130, y: 370, maxW: 900 }) + textStatic("ARGENTINA", 99, { size: 130, y: 370 + 124, maxW: 900 }); }
  else if (f < S.med) sc = shMiss(f - S.miss, S.med - S.miss, [q(T_ANOTHER), q(T_PEN), q(T_STEPS), q(T_MISS) - 2].map((x) => x - S.miss));
  else if (f < S.press) sc = shMedals(f - S.med, S.press - S.med, [q(T_LOSE) - 4, q(T_THIRD) - 4, q(T_FINAL3) - 4, q(T_FINAL3) + 10].map((x) => x - S.med));
  else if (f < S.rain) sc = shPress(f - S.press, S.rain - S.press, q(T_FORME) - S.press);
  else if (f < S.back) sc = shRain(f - S.rain, S.back - S.rain, [q(T_SIGNS), q(T_FANS), q(T_DONT)].map((x) => x - S.rain));
  else if (f < S.score) sc = shBack(f - S.back, S.score - S.back, kDARK - S.back);
  else if (f < S.lift) sc = shScore(f - S.score, S.lift - S.score, [q(T_FINAL22), q(T_PEN22) + 12, q(T_SCORES) - 4].map((x) => x - S.score), kFRZ - S.score);
  else if (f < S.end) sc = shLift(f - S.lift, S.end - S.lift, q(T_ALMOST) - S.lift);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.miss && !(f >= kDARK && f < kDARKe)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("COMEBACK|OR DESTINY?", 1, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
