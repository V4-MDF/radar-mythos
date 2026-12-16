// Football Mythos · #82 "Messi: 5 things you didn't know" — PRINCIPAL (~38,4 s, loop)
// 1) guardanapo assinado pelo diretor do Barça em 14/12/2000 (Messi com 13); 2) deficiência de hormônio do crescimento aos 11, injeção todo dia;
// 3) 1º gol pelo Barça: cavadinha após passe do Ronaldinho, aos 17 (01/05/2005, camisa 30); 4) 91 gols em 2012, contra os 85 de Gerd Müller (1972);
// 5) único com duas Bolas de Ouro da Copa (2014 e 2022). Guardanapo com rabiscos ilegíveis; bolas douradas genéricas; sem escudo nem marca.
// v1 (16/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, confetti, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Messi's first contract was a napkin.", "Number one. December 2000. Barcelona's director grabs a paper napkin and writes the deal. Messi is 13.", "Number two. At 11, doctors found a growth hormone deficiency. He needed an injection every day.",
  "Number three. His first goal for Barcelona? A chip, from a Ronaldinho pass. He was 17.", "Number four. In 2012, he scored 91 goals in one calendar year. The old record, Gerd Müller's 85, had stood for 40 years.",
  "Number five. He's the only player to win the World Cup's best-player award twice: 2014 and 2022.", "Most shocking: the napkin… or the 91 goals?"];
export const PLAN = [[0.08, 2.67], [2.95, 9.27], [9.55, 15.1], [15.38, 20.02], [20.8, 29.39], [29.67, 35.27], [35.75, 37.85]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).messi5, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).messi5; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 16/12)
const T_DIR = 4.58, T_NAPKIN = 6.58, T_IS13 = 8.22, T_DOCTORS = 10.85, T_NEEDED = 13.35, T_CHIP = 17.29, T_PASS = 18.81, T_SCORED = 22.32, T_91 = 22.99, T_CAL = 24.6, T_OLD = 25.84, T_FORTY = 28.43,
  T_ONLY = 30.49, T_TWICE = 33.07, T_2014 = 33.58, T_2022 = 34.61;
export const FRZ = 18;
const kFRZ = q(T_91) + 14;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: kFRZ, silence: [q(SEG[3][1]) + 2, q(SEG[4][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[kFRZ, kFRZ + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p82_messi5");
const lerp = (a, b, u) => a + (b - a) * u;
const cam3 = (l, len, cuts, mv, cx, cy) => { let i = 0; while (i < cuts.length && l >= cuts[i]) i++; const a = i ? cuts[i - 1] : 0, b = i < cuts.length ? cuts[i] : len; const m = mv[i]; return camBlock(l - a, b - a, [m], m.cx ?? cx, m.cy ?? cy); };
const SKY = "#75aadb", YEL = "#f7d117", GOLD = "#f2c94c", BAR = ["#a50044", "#004d98", "#edbb00", "#f4f4f0"];

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 2, 2, 2, 2, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: i === 4 || i === 1 ? 62 : 70, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
// número do segredo (canto de cima, abaixo da legenda): "1/5" grande
const num = (n, l) => { const u = BZ.out(clamp(l / 8)); return `<g opacity="${f2(u)}" transform="translate(900 ${f2(760 - 20 * (1 - u))})"><circle r="92" fill="#b8f135"/><text y="34" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="96" text-anchor="middle" fill="#0b0d14">${n}/5</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }), k, cx, hy }; }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const night = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const bordo = (id = "bb") => night(id, "#7a1830", "#1a0408") + glow(540, 700, 520, 400, 0.35, "#ffd9a0", id);

// o guardanapo amassado com rabiscos azuis ilegíveis e "MESSI" no rodapé; w = quanto do rabisco já foi escrito (0–1)
function napkin(cx, cy, s, rot, w = 1, o = {}) { let g = `<path d="M-180,-170 L-60,-186 L70,-172 L184,-182 L176,-60 L190,60 L176,180 L40,170 L-70,186 L-186,174 L-176,50 L-190,-70 Z" fill="#f8f6ee" stroke="#c8c4b6" stroke-width="5"/>`;
  g += `<path d="M-120,-150 L-60,40 M60,-160 L20,60 M-150,90 L170,-40" stroke="#dcd8ca" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < 4; i++) { const y = -120 + i * 48, len = 280 - i * 30; const d = Array.from({ length: 14 }, (_, j) => `${f2(-150 + (len * j) / 13)},${f2(y + 10 * Math.sin(j * 1.7 + i))}`).join(" L");
    s0: { const p = clamp(w * 4 - i); if (p > 0) g += `<path d="M${d}" stroke="#1d4fb0" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${f2(len * 1.3 * p)} 2000"/>`; } }
  if (w >= 0.95 || o.name) g += `<text y="150" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#1d4fb0">MESSI</text>`;
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(s)})">${g}</g>`; }

// ---------- 0 · gancho = capa: Messi sorrindo com o guardanapo ao lado do rosto. Guardanapo sobe (0,5 s) → sorriso (1 s) → push-in no guardanapo (1,5 s) → o menino de 13 (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 48) { const k = l - 48, c = camBlock(k, len - 48, [{ s0: 1.08, s1: 1.0 }], 540, 1000);
    const F = face(C.kid, { mouth: "smile", brow: 0.3, look: [0, -4] }, l, { s: 3.4, hy: 900 });
    return c.open + bordo("bk") + F.svg + dust(l, 12) + c.close + `<rect width="1080" height="1920" fill="#7a1830" fill-opacity="${f2(0.6 * (1 - clamp(k / 6)))}"/>` + SHADE(700, 0.45) + tag("AGE 13", k - 4, 1640, YEL); }
  const zoom = end ? 1.06 - 0.04 * clamp(l / len) : 1.02 + 0.03 * clamp(l / 24) + 0.22 * BZ.io(clamp((l - 36) / 12));
  const c = camBlock(l, len, [{ s0: zoom, s1: zoom, x0: 4 * Math.sin(l * 0.15), x1: 4 * Math.sin(l * 0.15) }], end ? 540 : 790, end ? 1100 : 1080);
  const up = end ? 1 : BZ.out(clamp((l - 12) / 10)), big = end || l >= 24;
  const F = face(C.m22, { mouth: big ? "grin" : "smile", brow: big ? 0.7 : 0.3, look: [6, 0] }, l, { s: 3.3, hy: 880, cx: 470, armR: [lerp(40, 150, up), lerp(60, 120, up)], handR: "open" });
  return c.open + bordo("bh") + F.svg + napkin(800, lerp(1350, 1050, up), 1.25, 8 - 4 * up) + dust(l, 12) + c.close + SHADE(700, 0.45); }

// ---------- 1 · dezembro de 2000: a data → o diretor pega o guardanapo → a mão escrevendo → o menino de 13 ----------
function table(l) { return night("nbT", "#6a3a1a", "#140804") + glow(540, 1100, 600, 400, 0.4, "#ffd9a0", "t") + `<rect y="1250" width="1080" height="670" fill="#8a4a1e"/><rect y="1250" width="1080" height="16" fill="#b0682e"/>` +
  `<ellipse cx="220" cy="1420" rx="110" ry="36" fill="#f4f2ea" stroke="#c8c4b6" stroke-width="5"/><path d="M880,1300 L960,1560" stroke="#c8ccd4" stroke-width="12" stroke-linecap="round"/><path d="M930,1300 L990,1540" stroke="#c8ccd4" stroke-width="12" stroke-linecap="round"/>`; }
function shNapkin(l, len, ks) { const [kD, kN, k13] = ks;
  if (l < kD) { const c = camBlock(l, kD, [{ s0: 1.1, s1: 1.0 }], 540, 1100), u = BZ.out(clamp(l / 8)); // a data
    let s = night("nbC", "#1d3a6a", "#060a14") + `<g transform="translate(540 1100) scale(${f2(0.8 + 0.2 * u)}) rotate(${f2(-4 + 4 * u)})"><rect x="-260" y="-300" width="520" height="600" rx="24" fill="#f4f4f0"/><rect x="-260" y="-300" width="520" height="150" rx="24" fill="#c81e2a"/><rect x="-260" y="-180" width="520" height="30" fill="#c81e2a"/>` +
      `<text y="-200" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#fff">DEC</text><text y="150" font-family="Barlow Condensed" font-weight="800" font-size="300" text-anchor="middle" fill="#1a1a20">2000</text></g>`;
    return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.45) + num(1, l) + tag("THE NAPKIN", l - 4, 1700, YEL); }
  if (l < kN) { const k = l - kD, c = camBlock(k, kN - kD, [{ s0: 1.0, s1: 1.07 }], 540, 1100), up = BZ.out(clamp((k - 6) / 10)); // o diretor pega o guardanapo
    const F = face(C.dir, { mouth: k > 10 ? "grin" : "o", brow: 0.6 }, l, { s: 2.6, hy: 860, cx: 470, armR: [lerp(30, 120, up), 60], handR: "open" });
    return c.open + table(l) + F.svg + napkin(lerp(820, 780, up), lerp(1400, 1050, up), 0.9, 10 - 6 * up, 0) + c.close + SHADE(700, 0.45) + num(1, 99) + tag("BARÇA DIRECTOR", k - 2, 1720); }
  if (l < k13) { const k = l - kN, c = camBlock(k, k13 - kN, [{ s0: 1.25, s1: 1.15 }], 540, 1100), w = clamp(k / (k13 - kN - 6)); // a mão escrevendo
    const px = -150 * 1.9 + 540 + 280 * 1.9 * ((w * 4) % 1) * 0.95, py = 1100 + (-120 + Math.min(3, Math.floor(w * 4)) * 48) * 1.9;
    let s = table(l) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.15"/>` + napkin(540, 1100, 1.9, -3, w);
    s += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(-35)"><rect x="-10" y="-260" width="22" height="250" rx="8" fill="#1a1a20"/><path d="M-10,-10 L1,20 L12,-10 Z" fill="#c8ccd4"/></g><g transform="translate(${f2(px + 100)} ${f2(py - 150)}) rotate(-35)"><ellipse rx="70" ry="52" fill="#d9a882" stroke="#6a4a32" stroke-width="7"/><ellipse cx="-56" cy="30" rx="26" ry="20" fill="#d9a882" stroke="#6a4a32" stroke-width="6"/><path d="M40,-40 Q140,-60 240,-30" stroke="#6a4a32" stroke-width="7" fill="none"/></g>`;
    return c.open + s + c.close + SHADE(700, 0.45) + num(1, 99); }
  const k = l - k13, c = camBlock(k, len - k13, [{ s0: 1.0, s1: 1.08 }], 540, 1100); // o menino do outro lado da mesa
  const F = face(C.kid, { mouth: "smile", brow: 0.4, look: [-6, 6] }, l, { s: 2.6, hy: 900 });
  return c.open + table(l) + F.svg + napkin(760, 1380, 0.8, -6, 1) + c.close + SHADE(700, 0.45) + num(1, 99) + tag("MESSI IS 13", k - 2, 1720, YEL); }

// ---------- 2 · aos 11: a régua de altura → o diagnóstico → a injeção todo dia (caneta estilizada, sem agulha) ----------
function ruler(x, l, mark = null) { let s = `<rect x="${x - 50}" y="300" width="100" height="1400" fill="#f4e8c8" stroke="#8a7a5a" stroke-width="6"/>`;
  for (let i = 0; i <= 28; i++) { const y = 1700 - i * 50, w = i % 2 ? 30 : 60; s += `<rect x="${x - 50}" y="${y - 3}" width="${w}" height="6" fill="#5a4a2a"/>`; if (i % 4 === 0) s += `<text x="${x + 46}" y="${y + 12}" font-family="Barlow Condensed" font-weight="800" font-size="34" text-anchor="end" fill="#5a4a2a">${100 + i * 5}</text>`; }
  if (mark != null) s += `<path d="M${x - 70},${mark} L${x + 70},${mark}" stroke="#e0261c" stroke-width="12" stroke-opacity="${f2(0.5 + 0.5 * Math.abs(Math.sin(l * 0.3)))}"/>`;
  return s; }
function shGrowth(l, len, ks) { const [kD, kN] = ks;
  if (l < kD) { const c = camBlock(l, kD, [{ s0: 1.0, s1: 1.06 }], 540, 1200); // o menino ao lado da régua
    let s = night("nbG", "#1a5a6a", "#04141a") + `<rect y="1700" width="1080" height="220" fill="#2a3a4a"/>` + ruler(780, l);
    s += whoV("front", { armL: [12, 10], armR: [30, 40], headRot: 4, face: { mouth: "smile", brow: 0.2, look: [8, -6] } }, C.kid, 520, 1700, 1.25);
    return c.open + s + c.close + SHADE(700, 0.45) + num(2, l) + tag("AGE 11", l - 4, 1820, YEL); }
  if (l < kN) { const k = l - kD, c = camBlock(k, kN - kD, [{ s0: 1.4, s1: 1.5, cx: 700, cy: 1250 }], 540, 1200); // a marca baixa piscando
    let s = night("nbG2", "#1a5a6a", "#04141a") + `<rect y="1700" width="1080" height="220" fill="#2a3a4a"/>` + ruler(780, l, 1180);
    s += whoV("front", { armL: [12, 10], armR: [12, 10], headRot: -4, face: { mouth: "sad", brow: -0.4, look: [8, -10] } }, C.kid, 520, 1700, 1.25);
    s += `<path d="M900,1050 L900,1160 M870,1130 L900,1170 L930,1130" stroke="#e0261c" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    return c.open + s + c.close + SHADE(700, 0.45) + num(2, 99) + tag("GROWTH HORMONE", k - 2, 1720, "#ff6a5a"); }
  const k = l - kN, c = camBlock(k, len - kN, [{ s0: 1.08, s1: 1.0 }], 540, 1100), days = Math.min(30, Math.floor(k / 1.6)); // a caneta e o calendário
  let s = night("nbG3", "#1a5a6a", "#04141a") + `<g transform="translate(540 1100)"><rect x="-380" y="-330" width="760" height="640" rx="24" fill="#f4f4f0"/><rect x="-380" y="-330" width="760" height="110" rx="24" fill="#2a8a9a"/>`;
  for (let i = 0; i < 30; i++) { const x = -330 + (i % 7) * 110, y = -180 + Math.floor(i / 7) * 100; s += `<rect x="${x - 40}" y="${y - 36}" width="80" height="72" rx="8" fill="#e8eef2"/>` + (i < days ? `<path d="M${x - 24},${y - 20} L${x + 24},${y + 20} M${x + 24},${y - 20} L${x - 24},${y + 20}" stroke="#e0261c" stroke-width="10" stroke-linecap="round"/>` : ""); }
  s += `</g><g transform="translate(830 820) rotate(${f2(-30 + 6 * Math.sin(k * 0.3))})"><rect x="-40" y="-240" width="80" height="420" rx="36" fill="#f4f4f0" stroke="#2a8a9a" stroke-width="10"/><rect x="-40" y="-80" width="80" height="60" fill="#2a8a9a"/><rect x="-26" y="180" width="52" height="40" rx="10" fill="#9aa4b0"/></g>`;
  return c.open + s + c.close + SHADE(700, 0.45) + num(2, 99) + tag("ONE SHOT A DAY", k - 2, 1720, YEL); }

// ---------- 3 · o 1º gol: o 30 de costas → a cavadinha por cima do goleiro → nas costas do Ronaldinho ----------
function pitch(l, seed, y0 = 460, h = 620) { return night("nbP" + seed, "#1a2a5a", "#04050c") + `<rect y="${y0 - 30}" width="1080" height="${h + 60}" fill="#101522"/>` + crowd(-20, y0, 1120, h, BAR, seed, l, 0.4, 10, 28) + floodlights(l, y0 - 110, 4, 0.9) +
  `<rect y="${y0 + h}" width="1080" height="${1920 - y0 - h}" fill="#2f8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${y0 + h + i * 120}" width="1080" height="60" fill="#3a9a40" fill-opacity="0.5"/>`).join(""); }
function shChip(l, len, ks) { const [kC, kP] = ks;
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.0, s1: 1.08 }], 540, 1200), ph = l * 0.5; // corrida do 30 de costas
    let s = pitch(l, 31) + whoV("front", { armL: [40, 30], armR: [40, 30], handL: "open", handR: "open", face: { mouth: "o" } }, C.gkA, 540, 1300, 0.55);
    s += bola(560, 1420, 26, { ang: l * 20 }) + whoV("back", { armL: [30 + 25 * Math.sin(ph), 20], armR: [30 - 25 * Math.sin(ph), 20] }, C.messi30, 520, 2700 - 16 * Math.abs(Math.sin(ph)), 1.6);
    return c.open + s + c.close + SHADE(700, 0.45) + num(3, l) + tag("BARÇA · 2005", l - 4, 1720); }
  if (l < kP) { const k = l - kC, u = clamp(k / (kP - kC - 4)), c = camBlock(k, kP - kC, [{ s0: 1.05, s1: 1.15 }], 540, 1150); // a cavadinha
    let s = night("nbCh", "#1a2a5a", "#04050c") + crowd(-20, 260, 1120, 640, BAR, 32, l, u > 0.9 ? 1.5 : 0.3, 12, 34) + `<rect y="900" width="1080" height="1020" fill="#2f8a3a"/>`;
    s += `<path d="M760,1500 L760,900 L1100,900" stroke="#f8f8f6" stroke-width="16" fill="none"/>`;
    s += `<g transform="translate(600 1500) rotate(${f2(-20 * clamp(k / 10))})">` + whoV("front", { armL: [150, 10], armR: [120, 20], handL: "open", handR: "open", face: { mouth: "o", brow: 0.6 } }, C.gkA, 0, 0, 0.9) + `</g>`;
    s += bola(lerp(240, 960, u), lerp(1460, 1240, u) - 620 * Math.sin(Math.PI * u), 38, { ang: k * 25 });
    return c.open + s + c.close + SHADE(700, 0.45) + num(3, 99) + tag("THE CHIP", k - 4, 1720, YEL); }
  const k = l - kP, c = camBlock(k, len - kP, [{ s0: 1.0, s1: 1.08 }], 540, 1050), j = Math.abs(Math.sin(k * 0.3)); // nas costas do Ronaldinho
  const R = face(C.ronB, { mouth: "grin", eyes: "happy", brow: 0.9 }, l, { s: 2.5, hy: 1080 - 10 * j, cx: 540, armL: [60, 60], armR: [60, 60] });
  const M = face(C.messi30, { mouth: "shout", brow: 1.0 }, l, { s: 2.2, hy: 640 - 20 * j, cx: 610, armL: [150, 20], armR: [150, 20], handL: "fist", handR: "fist", rot: 6 });
  let s = pitch(l, 33, 400, 700) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.15"/>` + M.svg + R.svg + confetti(l, BAR, 33, 60, 1);
  return c.open + s + c.close + SHADE(700, 0.45) + num(3, 99) + tag("RONALDINHO'S PASS · AGE 17", k - 2, 1720, YEL); }

// ---------- (silêncio) o calendário de 2012 virando ----------
function shFlip(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1100), m = Math.min(11, Math.floor(l * 0.9)), MO = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  let s = night("nbF", "#5a1a4a", "#0a0410") + `<g transform="translate(540 1100)"><rect x="-260" y="-300" width="520" height="600" rx="24" fill="#f4f4f0"/><rect x="-260" y="-300" width="520" height="160" rx="24" fill="#b8f135"/>` +
    `<text y="-190" font-family="Barlow Condensed" font-weight="800" font-size="100" text-anchor="middle" fill="#0b0d14">2012</text><text y="140" font-family="Barlow Condensed" font-weight="800" font-size="230" text-anchor="middle" fill="#1a1a20">${MO[m]}</text></g>`;
  return c.open + s + dust(l, 12) + c.close + SHADE(700, 0.45); }

// ---------- 4 · 91 gols: contador (congela no 91) → o ano inteiro → 85 × 91, 40 anos ----------
function shGoals(l, len, ks, kF) { const [k91, kCal, kOld, kForty] = ks, frz = l >= kF && l < kF + FRZ, lf = frz ? kF : l >= kF + FRZ ? l - FRZ : l;
  if (lf < kCal) { const c = cam3(lf, kCal, [k91 + 4], [{ s0: 1.0, s1: 1.15 }, { s0: 1.5, s1: 1.62 }], 540, 1100), n = Math.min(91, Math.round(91 * BZ.out(clamp(lf / (k91 + 12)))));
    let s = night("nbN", "#5a1a4a", "#0a0410") + glow(540, 1100, 560, 500, 0.4, "#b8f135", "n");
    for (let i = 0; i < 14; i++) { const R = rng(9100 + i), p = ((lf * 2 + R() * 60) % 60) / 60; s += bola(f2(R() * 1080), f2(1900 - p * 1600), 18 + R() * 14, { ang: lf * 20 + i * 40 }).replace("<g", `<g opacity="${f2(0.5 * Math.sin(Math.PI * p))}"`); }
    s += `<text x="540" y="1260" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${n >= 91 ? 520 : 460}" text-anchor="middle" fill="${n >= 91 ? "#b8f135" : "#f4f4f0"}">${n}</text>`;
    return c.open + s + c.close + (frz ? `<rect width="1080" height="1920" fill="#b8f135" fill-opacity="${f2(0.12 * (1 - (l - kF) / FRZ))}"/>` : "") + SHADE(700, 0.45) + num(4, lf) + tag("91 GOALS", lf - k91, 1700, "#b8f135"); }
  if (lf < kOld) { const k = lf - kCal, c = camBlock(k, kOld - kCal, [{ s0: 1.06, s1: 1.0 }], 540, 1100), m = Math.min(12, Math.floor(k / 2.4)); // 12 meses riscados
    let s = night("nbY", "#5a1a4a", "#0a0410") + `<g transform="translate(540 1080)"><rect x="-420" y="-380" width="840" height="760" rx="24" fill="#f4f4f0"/><text y="-280" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#1a1a20">2012</text>`;
    for (let i = 0; i < 12; i++) { const x = -280 + (i % 3) * 280, y = -150 + Math.floor(i / 3) * 140; s += `<rect x="${x - 110}" y="${y - 50}" width="220" height="100" rx="12" fill="${i < m ? "#b8f135" : "#e8eef2"}"/><text x="${x}" y="${y + 20}" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#1a1a20">${["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][i]}</text>`; }
    s += `</g>`;
    return c.open + s + c.close + SHADE(700, 0.45) + num(4, 99) + tag("ONE CALENDAR YEAR", k - 2, 1720); }
  const k = lf - kOld;
  if (k >= kForty - kOld) { const kk = k - (kForty - kOld), c = camBlock(kk, len - FRZ - kForty, [{ s0: 1.1, s1: 1.0 }], 540, 1100), u = BZ.io(clamp(kk / 14)); // linha do tempo 1972 → 2012
    let s = night("nbR2", "#5a1a4a", "#0a0410") + `<path d="M160,1100 L${f2(160 + 760 * u)},1100" stroke="#b8f135" stroke-width="18" stroke-linecap="round"/><circle cx="160" cy="1100" r="30" fill="#9aa4b0"/><circle cx="${f2(160 + 760 * u)}" cy="1100" r="30" fill="#b8f135"/>` +
      `<text x="160" y="1220" font-family="Barlow Condensed" font-weight="800" font-size="80" text-anchor="middle" fill="#c8ccd4">1972</text><text x="920" y="1220" font-family="Barlow Condensed" font-weight="800" font-size="80" text-anchor="middle" fill="#b8f135" opacity="${f2(u)}">2012</text>` +
      `<text x="540" y="1000" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="180" text-anchor="middle" fill="#f4f4f0">${Math.round(40 * u)} YEARS</text>`;
    return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.45) + num(4, 99); }
  const c = camBlock(k, kForty - kOld, [{ s0: 1.0, s1: 1.14, x0: -20, x1: 20 }], 540, 1100); // 85 × 91
  const g1 = BZ.out(clamp(k / 10)), g2 = BZ.out(clamp((k - 8) / 12));
  let s = night("nbR", "#5a1a4a", "#0a0410") + `<rect x="120" y="1560" width="840" height="10" fill="#f4f4f0"/>`;
  s += `<rect x="220" y="${f2(1560 - 760 * g1)}" width="260" height="${f2(760 * g1)}" fill="#9aa4b0"/><text x="350" y="${f2(1530 - 760 * g1)}" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#f4f4f0">85</text><text x="350" y="1660" font-family="Barlow Condensed" font-weight="800" font-size="64" text-anchor="middle" fill="#c8ccd4">MÜLLER · 1972</text>`;
  s += `<rect x="600" y="${f2(1560 - 820 * g2)}" width="260" height="${f2(820 * g2)}" fill="#b8f135"/><text x="730" y="${f2(1530 - 820 * g2)}" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#f4f4f0">91</text><text x="730" y="1660" font-family="Barlow Condensed" font-weight="800" font-size="64" text-anchor="middle" fill="#b8f135">MESSI · 2012</text>`;
  return c.open + s + c.close + SHADE(700, 0.45) + num(4, 99) + tag("THE OLD RECORD", k - 4, 1800, YEL); }

// ---------- 5 · duas bolas douradas: o rosto → uma bola → 2014 e 2022 lado a lado ----------
function goldBall(cx, cy, r, l, lab, u = 1) { if (u <= 0) return ""; const sc = 0.6 + 0.4 * BZ.out(u);
  let g = `<radialGradient id="gb${cx}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff6c8"/><stop offset="0.45" stop-color="${GOLD}"/><stop offset="1" stop-color="#8a6420"/></radialGradient><circle r="${r}" fill="url(#gb${cx})" stroke="#6a4a10" stroke-width="8"/>`;
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + l * 0.12; g += `<path d="M${f2(Math.cos(a) * r * 0.55)},${f2(Math.sin(a) * r * 0.55)} m-${f2(r * 0.16)},0 l${f2(r * 0.16)},-${f2(r * 0.14)} l${f2(r * 0.16)},${f2(r * 0.14)} l-${f2(r * 0.06)},${f2(r * 0.18)} l-${f2(r * 0.2)},0 Z" fill="#c8962a" fill-opacity="0.7"/>`; }
  g += `<circle r="${f2(r * 0.16)}" fill="#c8962a" fill-opacity="0.7"/>`;
  return glow(cx, cy, r * 2, r * 2, 0.5, "#ffd98a", "g" + cx) + `<g transform="translate(${cx} ${f2(cy + 14 * Math.sin(l * 0.2 + cx))}) scale(${f2(sc)})">${g}</g>` + (lab ? `<text x="${cx}" y="${cy + r + 110}" font-family="Barlow Condensed" font-weight="800" font-size="96" text-anchor="middle" fill="${GOLD}" opacity="${f2(clamp(u * 2))}">${lab}</text>` : ""); }
function shTwice(l, len, ks) { const [kO, k14, k22] = ks;
  if (l < kO) { const c = camBlock(l, kO, [{ s0: 1.0, s1: 1.08 }], 540, 1000);
    const F = face(C.m22, { mouth: "smile", brow: 0.5 }, l, { s: 3.2, hy: 860 });
    return c.open + night("nbW", "#3a2a0a", "#0a0602") + glow(540, 900, 520, 520, 0.4) + F.svg + c.close + SHADE(700, 0.45) + num(5, l); }
  if (l < k14) { const k = l - kO, c = camBlock(k, k14 - kO, [{ s0: 1.2, s1: 1.05 }], 540, 1050);
    return c.open + night("nbW2", "#1a2a6a", "#04060e") + goldBall(540, 1050, 230, l, "", clamp(k / 8)) + dust(l, 14) + c.close + SHADE(700, 0.45) + num(5, 99) + tag("BEST PLAYER AWARD", k - 4, 1720, YEL); }
  const k = l - k14, c = cam3(k, len - k14, [k22 - k14 + 2], [{ s0: 1.55, s1: 1.45, cx: 300, cy: 1050 }, { s0: 1.0, s1: 1.1 }], 540, 1050);
  return c.open + night("nbW3", "#3a2a0a", "#0a0602") + goldBall(300, 1000, 180, l, "2014", clamp(k / 8)) + goldBall(780, 1000, 180, l, "2022", clamp((l - k22) / 8)) + dust(l, 14) + c.close + SHADE(700, 0.45) + num(5, 99) + tag("TWICE · THE ONLY ONE", k - 2, 1720, "#b8f135"); }

const S = { one: q(SEG[1][0]) - 2, two: q(SEG[2][0]) - 2, three: q(SEG[3][0]) - 2, flip: q(SEG[3][1]) + 4, four: q(SEG[4][0]) - 2, five: q(SEG[5][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.one) { sc = shHook(f, S.one); if (f < 48) tx = textStatic("MESSI: 5", 99, { size: 140, y: 370, maxW: 900 }) + textStatic("SECRETS", 0, { size: 140, y: 370 + 132, maxW: 900 }); }
  else if (f < S.two) sc = shNapkin(f - S.one, S.two - S.one, [q(T_DIR), q(T_NAPKIN), q(T_IS13)].map((x) => x - S.one));
  else if (f < S.three) sc = shGrowth(f - S.two, S.three - S.two, [q(T_DOCTORS), q(T_NEEDED)].map((x) => x - S.two));
  else if (f < S.flip) sc = shChip(f - S.three, S.flip - S.three, [q(T_CHIP), q(T_PASS)].map((x) => x - S.three));
  else if (f < S.four) sc = shFlip(f - S.flip, S.four - S.flip);
  else if (f < S.five) sc = shGoals(f - S.four, S.five - S.four, [q(T_91), q(T_CAL), q(T_OLD), q(T_FORTY)].map((x) => x - S.four - (x > kFRZ ? FRZ : 0)), kFRZ - S.four);
  else if (f < S.end) sc = shTwice(f - S.five, S.end - S.five, [q(T_ONLY) + 6, q(T_2014) - 4, q(T_2022) - 2].map((x) => x - S.five));
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.one) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("THE NAPKIN|OR THE 91?", 2, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.05"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
