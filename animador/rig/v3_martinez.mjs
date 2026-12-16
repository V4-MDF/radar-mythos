// Football Mythos · #85 "Messi's keeper won. Then the law changed." — LEVE origem-de-regra (~24,3 s, loop)
// Final de 18/12/2022: disputa de pênaltis; Martínez defende uma (Coman) e joga a bola longe antes da cobrança do Tchouaméni (confirmado 16/12:
// Eurosport, Football365, Yahoo/Telegraph e o próprio Martínez); a França erra de novo e a Argentina é campeã. Lei 14 a partir de 01/07/2023:
// o goleiro não pode distrair o batedor de forma desleal (ex.: atrasar a cobrança, tocar nas traves). O IFAB não cita o Martínez: só a sequência.
// Sem escudo nem patrocinador; batedor genérico. v1 (16/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, confetti, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Messi's keeper won. Then the law changed.", "Qatar, 2022. The World Cup final goes to penalties. In goal for Argentina: Emiliano Martínez.", "He saves one. Then come the mind games.",
  "France miss again. Argentina are world champions.", "Months later, the lawmakers add one line: the keeper must not unfairly distract the kicker. No delaying. No touching the posts.", "Mind games: part of football, or cheating?"];
export const PLAN = [[0.08, 2.64], [2.86, 8.89], [9.11, 10.98], [11.2, 14.1], [14.77, 21.32], [21.54, 23.63]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).martinez, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).martinez; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 16/12)
const T_FINAL = 4.88, T_PEN = 5.68, T_INGOAL = 6.32, T_EMI = 7.3, T_SAVES = 9.14, T_MIND = 9.93, T_ARG = 12.13, T_ADD = 16.04, T_KEEPER = 17.0, T_NODEL = 19.61, T_NOTOUCH = 20.27;
export const FRZ = 14;
const kFRZ = q(SEG[3][1]) + 2;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: kFRZ, silence: [q(SEG[3][1]) + 2, q(SEG[4][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[kFRZ, kFRZ + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p85_martinez");
const lerp = (a, b, u) => a + (b - a) * u;
const cam3 = (l, len, cuts, mv, cx, cy) => { let i = 0; while (i < cuts.length && l >= cuts[i]) i++; const a = i ? cuts[i - 1] : 0, b = i < cuts.length ? cuts[i] : len; const m = mv[i]; return camBlock(l - a, b - a, [m], m.cx ?? cx, m.cy ?? cy); };
const SKY = "#75aadb", YEL = "#f7d117";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8500 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 4, 4, 5, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: i === 4 || i === 1 ? 64 : 74, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }), k, cx, hy }; }
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a", id = "") => `<radialGradient id="gl${id}${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${id}${cx}_${cy})"/>`;
const night = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const flashes = (l, n = 10, seed = 3) => { let s = ""; for (let i = 0; i < n; i++) { const R = rng(seed * 100 + i), per = 18 + Math.floor(R() * 20), ph = Math.floor(R() * per), t = (l + ph) % per;
  if (t < 6) s += `<circle cx="${f2(R() * 1080)}" cy="${f2(500 + R() * 900)}" r="${f2(16 + 40 * (1 - t / 6))}" fill="#fff6e0" fill-opacity="${f2(0.7 * (1 - t / 6))}"/>`; } return s; };
const ARGC = [SKY, "#f6f6f3", SKY, "#f2c94c", "#1d3f94"];
function pitchNight(l, seed = 16, y0 = 460, h = 620) { return night("nbP" + seed, "#1a2a5a", "#04050c") + `<rect y="${y0 - 30}" width="1080" height="${h + 60}" fill="#101522"/>` + crowd(-20, y0, 1120, h, ARGC, seed, l, 0.4, 10, 28) + floodlights(l, y0 - 110, 4, 0.9) +
  `<rect y="${y0 + h}" width="1080" height="${1920 - y0 - h}" fill="#2f8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${y0 + h + i * 120}" width="1080" height="60" fill="#3a9a40" fill-opacity="0.5"/>`).join(""); }
function goal(cx, cy, w, h) { let s = `<rect x="${cx - w / 2}" y="${cy - h}" width="${w}" height="${h}" fill="#dfe6ec" fill-opacity="0.08"/>`;
  for (let i = 0; i <= 16; i++) { const x = cx - w / 2 + (w * i) / 16; s += `<path d="M${f2(x)},${cy - h} L${f2(x)},${cy}" stroke="#e8eef4" stroke-width="3" stroke-opacity="0.45"/>`; }
  for (let j = 0; j <= 8; j++) { const y = cy - h + (h * j) / 8; s += `<path d="M${cx - w / 2},${f2(y)} L${cx + w / 2},${f2(y)}" stroke="#e8eef4" stroke-width="3" stroke-opacity="0.45"/>`; }
  return s + `<path d="M${cx - w / 2},${cy} L${cx - w / 2},${cy - h} L${cx + w / 2},${cy - h} L${cx + w / 2},${cy}" stroke="#f8f8f6" stroke-width="${f2(w / 70)}" fill="none"/>`; }
const card = (cx, cy, s, rot, op = 1) => `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(s)})" opacity="${f2(op)}"><rect x="-150" y="-210" width="300" height="420" rx="22" fill="${YEL}" stroke="#a88a00" stroke-width="10"/><rect x="-120" y="-180" width="80" height="360" rx="14" fill="#fff6a0" fill-opacity="0.35"/></g>`;

// ---------- 0 · gancho = capa: Martínez de frente, de verde, cartão amarelo atrás. Luvas abrem (0,5 s) → grito (1 s) → Messi de braços para o alto atrás (1,5 s) → o cartão cresce (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end, ph = end ? 99 : l;
  const push = end ? 1.08 - 0.06 * clamp(l / len) : 1.02 + 0.03 * clamp(l / 24) + 0.05 * BZ.io(clamp((l - 36) / 12));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 6 * Math.sin(l * 0.15), x1: 6 * Math.sin(l * 0.15) }], 540, 1100);
  const open = end ? 1 : BZ.out(clamp((l - 12) / 8)), shout = end || l >= 24, messi = end || l >= 36, cardIn = end ? 1 : BZ.out(clamp((l - 46) / 10));
  let s = night("nbH", "#2a3a2a", "#050806") + glow(540, 900, 560, 560, 0.3, "#f7d117", "h");
  s += card(250, 800, 1.15 + 0.25 * cardIn, -12 + 4 * cardIn, 0.55 + 0.45 * cardIn);
  if (messi) { const j = Math.abs(Math.sin(l * 0.3)); s += whoV("front", { armL: [160, 10], armR: [150, 20], handL: "fist", handR: "fist", face: { mouth: "grin", eyes: "happy" } }, C.m22, 880, 2300 - 30 * j, 1.45); }
  const F = face(C.emi, { mouth: shout ? "shout" : "press", brow: shout ? 1.0 : 0.2 }, l, { s: 3.4, hy: 820, armL: [lerp(20, 120, open), lerp(40, 30, open)], armR: [lerp(20, 120, open), lerp(40, 30, open)], handL: "open", handR: "open" });
  s += F.svg;
  return c.open + s + dust(l, 14) + c.close + SHADE(700, 0.45); }

// ---------- 1 · Lusail: a final vai aos pênaltis → a bola na marca → Martínez no gol ----------
function shFinal(l, len, ks) { const [kP, kG, kE] = ks;
  const c = cam3(l, len, [kP, kG, kE], [{ s0: 1.0, s1: 1.07 }, { s0: 1.0, s1: 1.1, cy: 1350 }, { s0: 1.0, s1: 1.06 }, { s0: 1.25, s1: 1.32, cy: 950 }], 540, 1200);
  let s = "";
  if (l < kP) { s = pitchNight(l) + goal(540, 1180, 640, 220) + whoV("front", { armL: [80, 20], armR: [80, 20], handL: "open", handR: "open", face: { mouth: "press" } }, C.emi, 540, 1190, 0.42);
    s += whoV("back", { armL: [12, 10], armR: [12, 10] }, C.m22, 230, 2300, 1.0) + whoV("back", { armL: [12, 10], armR: [12, 10] }, C.fra, 860, 2330, 1.0);
    return c.open + s + c.close + SHADE(700, 0.45) + tag("QATAR 2022 · THE FINAL", l - 2, 1720); }
  if (l < kG) { const k = l - kP; s = night("nbS", "#1a2a5a", "#04050c") + crowd(-20, 260, 1120, 520, ARGC, 19, l, 0.3, 12, 34) + `<rect y="780" width="1080" height="1140" fill="#2f8a3a"/>` + `<ellipse cx="540" cy="1450" rx="40" ry="14" fill="#f4f4f0"/>` + bola(540, 1400, 70 + 4 * Math.sin(k * 0.3));
    return c.open + s + c.close + SHADE(700, 0.45) + tag("PENALTIES", k - 2, 1720, YEL); }
  const k = l - kG, sw = Math.sin(l * 0.3); // Martínez na linha, braços abertos, balançando
  s = pitchNight(l, 21, 300, 640) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.15"/>` + goal(540, 1700, 1300, 900);
  const F = face(C.emi, { mouth: k > 20 ? "grin" : "press", brow: 0.6 }, l, { s: 2.4, hy: 960 + 10 * sw, cx: 540 + 30 * sw, armL: [95 + 10 * sw, 15], armR: [95 - 10 * sw, 15], handL: "open", handR: "open" });
  s += F.svg;
  return c.open + s + c.close + SHADE(700, 0.45) + (l >= kE ? tag("EMILIANO MARTÍNEZ", l - kE, 1700, "#b8f135") : ""); }

// ---------- 2 · a defesa em mergulho → a bola jogada longe, encarando o batedor ----------
function shSave(l, len, kM) {
  if (l < kM) { const c = camBlock(l, kM, [{ s0: 1.05, s1: 1.15 }], 540, 1200), u = BZ.out(clamp(l / 10));
    let s = pitchNight(l, 24, 300, 600) + goal(540, 1600, 1200, 700);
    s += `<g transform="translate(${f2(lerp(540, 300, u))} ${f2(lerp(1240, 1180, u))}) rotate(${f2(-75 * u)})">` + whoV("front", { armL: [170, 5], armR: [150, 10], handL: "open", handR: "open", face: { mouth: "shout", brow: 0.8 } }, C.emi, 0, 760, 1.0) + `</g>`;
    s += bola(lerp(400, 140, clamp((l - 6) / 10)), lerp(1000, 900, clamp((l - 6) / 10)), 34, { ang: l * 25 });
    return c.open + s + c.close + SHADE(700, 0.45) + (l >= 6 ? tag("SAVED", l - 6, 1720, "#b8f135") : ""); }
  const k = l - kM, c = camBlock(k, len - kM, [{ s0: 1.0, s1: 1.1 }], 540, 1050), u = clamp(k / 16); // joga a bola longe e encara
  let s = pitchNight(l, 25, 300, 640) + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.2"/>`;
  const F = face(C.emi, { mouth: k > 10 ? "smile" : "press", brow: -0.4, look: [8, 0] }, l, { s: 3.0, hy: 900, cx: 520, armR: [lerp(30, 140, BZ.out(clamp(k / 6))), 20], handR: "open" });
  const ub = clamp((k - 4) / 22); s += F.svg + bola(lerp(800, 1160, ub), lerp(640, 420, ub) - 160 * Math.sin(Math.PI * ub), 40, { ang: k * 30 });
  return c.open + s + c.close + SHADE(700, 0.45) + tag("MIND GAMES", k - 2, 1700, YEL); }

// ---------- 3 · a bola passa ao lado da trave → Messi de joelhos, braços para o alto (congela no silêncio) ----------
function shChamp(l, len, kA, kF) { const frz = l >= kF && l < kF + FRZ, lf = frz ? kF : l >= kF + FRZ ? l - FRZ : l;
  if (lf < kA) { const c = camBlock(lf, kA, [{ s0: 1.1, s1: 1.2 }], 540, 1100), u = clamp(lf / (kA - 4));
    let s = night("nbM", "#1a2a5a", "#04050c") + crowd(-20, 260, 1120, 640, ARGC, 26, l, 0.3, 12, 34) + `<rect y="900" width="1080" height="1020" fill="#2f8a3a"/>` + goal(400, 1500, 1100, 700);
    s += bola(lerp(300, 1050, u), lerp(1700, 1050, u), lerp(70, 36, u), { ang: lf * 30 });
    return c.open + s + c.close + SHADE(700, 0.45) + tag("WIDE", lf - 6, 1720, "#ff6a5a"); }
  const k = lf - kA, c = camBlock(k, len - FRZ - kA, [{ s0: 1.02, s1: 1.12 }], 540, 1150), j = Math.abs(Math.sin(k * 0.25));
  let s = night("nbC", "#2a3a6a", "#05060e") + crowd(-20, 460, 1120, 700, ARGC, 27, l, 1.6, 11, 30) + `<rect y="1180" width="1080" height="740" fill="#2f8a3a"/>` + flashes(l, 10, 6) + glow(540, 900, 520, 420, 0.4, "#ffd98a", "c");
  const F = face(C.m22, { mouth: "shout", eyes: "happy", brow: 1.0 }, l, { s: 2.8, hy: 900 - 20 * j, armL: [165, 15], armR: [160, 20], handL: "fist", handR: "fist" });
  s += F.svg + confetti(l, [SKY, "#f6f6f3", "#f2c94c"], 27, 80, 1.2);
  return c.open + s + c.close + (frz ? `<rect width="1080" height="1920" fill="#ffc84a" fill-opacity="${f2(0.14 * (1 - (l - kF) / FRZ))}"/>` : "") + SHADE(700, 0.45) + tag("CHAMPIONS", k - 4, 1700, "#b8f135"); }

// ---------- 4 · a lei: a folha carimbada → a linha nova → relógio riscado → trave riscada ----------
function page(l, hl) { let s = `<g transform="translate(540 1080) rotate(-3)"><rect x="-400" y="-560" width="800" height="1120" rx="12" fill="#f9dc8a" stroke="#b88a2a" stroke-width="8"/>` +
  `<text x="-340" y="-450" font-family="Barlow Condensed" font-weight="800" font-size="64" fill="#1a1a20">LAW 14 · THE PENALTY KICK</text>`;
  for (let i = 0; i < 9; i++) { const y = -360 + i * 70, w = 520 + ((i * 97) % 160); s += `<rect x="-340" y="${y}" width="${w}" height="20" rx="8" fill="#d69a4a"/>`; }
  s += `<rect x="-350" y="300" width="${f2(700 * hl)}" height="150" fill="#b8f135" fill-opacity="0.85"/><text x="-340" y="360" font-family="Barlow Condensed" font-weight="800" font-size="50" fill="#1a1a20">THE KEEPER MUST NOT UNFAIRLY</text><text x="-340" y="425" font-family="Barlow Condensed" font-weight="800" font-size="50" fill="#1a1a20">DISTRACT THE KICKER</text></g>`;
  return s; }
const stamp = (u, op = 1) => { const sc = 1 + 1.5 * (1 - BZ.out(clamp(u))); return `<g transform="translate(700 760) rotate(-12) scale(${f2(sc)})" opacity="${f2(clamp(u * 3) * op)}"><rect x="-230" y="-80" width="460" height="160" rx="16" fill="none" stroke="#c81e2a" stroke-width="16"/><text y="28" font-family="Barlow Condensed" font-weight="800" font-size="92" text-anchor="middle" fill="#c81e2a">NEW · 2023</text></g>`; };
function icon(kind, k) { const u = BZ.out(clamp(k / 6)), x = BZ.io(clamp((k - 6) / 8));
  let g = kind === "clock" ? `<circle r="220" fill="#f9dc8a" stroke="#1a1a20" stroke-width="22"/><path d="M0,0 L0,-150 M0,0 L${f2(110 * Math.sin(k * 0.4))},${f2(-110 * Math.cos(k * 0.4))}" stroke="#1a1a20" stroke-width="22" stroke-linecap="round"/>`
    : `<path d="M-240,220 L-240,-200 L240,-200 L240,220" stroke="#f8f8f6" stroke-width="34" fill="none"/><path d="M-240,-200 L-240,220" stroke="#f8f8f6" stroke-width="34"/>` + `<g transform="translate(-240 ${f2(-20 + 10 * Math.sin(k * 0.8))})"><rect x="-50" y="-36" width="100" height="72" rx="30" fill="#2f9a4a" stroke="#123a1e" stroke-width="8"/></g>`;
  return `<g transform="translate(540 1100) scale(${f2(0.7 + 0.3 * u)})">${g}<path d="M-300,-300 L${f2(-300 + 600 * x)},${f2(-300 + 600 * x)}" stroke="#e0261c" stroke-width="56" stroke-linecap="round"/><path d="M300,-300 L${f2(300 - 600 * x)},${f2(-300 + 600 * x)}" stroke="#e0261c" stroke-width="56" stroke-linecap="round"/></g>`; }
function shLaw(l, len, ks) { const [kAdd, kK, kD, kT] = ks;
  if (l < kK) { const c = camBlock(l, kK, [{ s0: 1.0, s1: 1.08 }], 540, 1000);
    let s = night("nbL", "#1a4a8a", "#06122a") + glow(540, 1000, 560, 600, 0.35) + page(l, 0) + (l >= kAdd - 4 ? stamp((l - kAdd + 4) / 6) : "");
    const sh = l >= kAdd && l < kAdd + 6 ? 10 * (1 - (l - kAdd) / 6) : 0;
    return `<g transform="translate(${f2(sh * Math.sin(l * 3))} 0)">` + c.open + s + dust(l, 10) + c.close + `</g>` + SHADE(700, 0.45) + tag("LAW CHANGE · 2023", l - 4, 1720); }
  if (l < kD) { const k = l - kK, c = camBlock(k, kD - kK, [{ s0: 1.4, s1: 1.5, cx: 540, cy: 1470 }], 540, 1000);
    return c.open + night("nbL2", "#1a4a8a", "#06122a") + page(l, BZ.io(clamp(k / 14))) + stamp(1, 0.6) + c.close + SHADE(700, 0.45); }
  const which = l < kT ? 0 : 1, k = l - (which ? kT : kD), c = camBlock(k, 30, [{ s0: 1.08, s1: 1.0 }], 540, 1100);
  return c.open + night("nbI" + which, which ? "#1a4a2a" : "#2a1a4a", "#05060a") + glow(540, 1100, 500, 500, 0.3, "#cfe4ff", "i" + which) + icon(which ? "post" : "clock", k) + c.close + SHADE(700, 0.45) + tag(which ? "NO TOUCHING THE POSTS" : "NO DELAYING", k - 2, 1720, "#ff6a5a"); }

const S = { fin: q(SEG[1][0]) - 2, save: q(SEG[2][0]) - 2, champ: q(SEG[3][0]) - 2, law: q(SEG[4][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.fin) { sc = shHook(f, S.fin); if (f < 48) tx = textStatic("MESSI'S KEEPER", 99, { size: 118, y: 360, maxW: 900 }) + textStatic("BROKE PENALTIES", 99, { size: 118, y: 360 + 112, maxW: 900 }) + textStatic("BROKE", 0, { size: 118, y: 360 + 112, maxW: 900 }); }
  else if (f < S.save) sc = shFinal(f - S.fin, S.save - S.fin, [q(T_PEN), q(T_INGOAL), q(T_EMI)].map((x) => x - S.fin));
  else if (f < S.champ) sc = shSave(f - S.save, S.champ - S.save, q(T_MIND) - 3 - S.save);
  else if (f < S.law) sc = shChamp(f - S.champ, S.law - S.champ, q(T_ARG) - 2 - S.champ, kFRZ - S.champ);
  else if (f < S.end) sc = shLaw(f - S.law, S.end - S.law, [q(T_ADD), q(T_KEEPER) - 2, q(T_NODEL) - 2, q(T_NOTOUCH) - 2].map((x) => x - S.law));
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.fin) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("PART OF FOOTBALL|OR CHEATING?", 3, l, { size: 110, y: 360, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
