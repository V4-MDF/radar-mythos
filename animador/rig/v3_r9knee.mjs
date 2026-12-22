// Football Mythos · #111 "How Did Ronaldo Come Back From This? 😳" — PRINCIPAL (~43 s, loop) · história.
// Lazio × Inter, final da Copa da Itália (12/04/2000): o tendão patelar rompido minutos após voltar; final de 1998 perdida; 2 gols na final de 2002.
// Sem detalhe gráfico de lesão (só joelheira, zoom e flash). Camisas lisas, sem escudo. v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["How did Ronaldo come back from this?", "Not Cristiano. The Brazilian. Rome, April 2000.", "A cup final, first leg. He's been out for months after knee surgery.", "Tonight he comes off the bench. The whole stadium watches.", "Minutes later, he runs at the defence. Then…", "His knee gives way. He goes down, holding it.", "The tendon is completely torn. And that's not the worst part…", "He misses the entire next season.", "Two years earlier, he'd already lost a World Cup final in Paris.", "R9 or Cristiano: who's the real Ronaldo?", "June 2002. World Cup final. Brazil against Germany.", "Two goals. World champion. And people still ask…"];
export const PLAN = [[0.08, 2.51], [2.91, 6.41], [6.81, 10.25], [10.65, 14.37], [14.77, 17.25], [17.65, 20.11], [20.51, 23.63], [24.03, 26.09], [26.49, 30.01], [30.41, 33.39], [34.39, 38.04], [38.44, 41.54]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).r9knee, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).r9knee; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.4 * 24);
const T = {};
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[10][0]), silence: [q(SEG[9][1]) + 2, q(SEG[10][0]) - 2], T: {} };
export const FREEZE = [];
export const HOLDS = [[q(SEG[5][0]) + 4, q(SEG[5][0]) + 22]];
export let DOODLE = 0;
const C = castL1Plain("p111_r9");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 3, 9, 5, 3, 1, 4, 3, 5, 0, 4, 99];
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
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#8ec5ea", "#1f4fc0", "#111216", "#f4f4f0"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
const brace = (x, y, s) => `<rect x="${f2(x - 34 * s)}" y="${f2(y - 26 * s)}" width="${f2(68 * s)}" height="${f2(52 * s)}" rx="${f2(16 * s)}" fill="#f4f4f0" stroke="#9a9aa0" stroke-width="${f2(4 * s)}"/>`;
// R9 correndo de frente; joelheira no joelho direito (lado esquerdo da tela)
function r9run(l, x, y, s, M = C.r9, face = { mouth: "press", brow: 0.7 }) { return whoV("front", runFront(l * 0.5, { face }), M, x, y, s) + brace(x - 40 * s, y - 250 * s, s); }
const r9Close = (l, o = {}) => face(o.M ?? C.r9, { mouth: o.mouth ?? "press", brow: o.brow ?? 0.5, look: o.look ?? [0, 0], eyes: o.eyes, tears: o.tears }, l, { s: o.s ?? 2.9, hy: o.hy ?? 780, cx: o.cx, rot: o.rot, armL: o.armL, armR: o.armR, handL: o.handL, handR: o.handR });
const cal = (x, y, s, n, sub) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-200" y="-220" width="400" height="440" rx="20" fill="#f4f4f0" stroke="#2a2d34" stroke-width="8"/><rect x="-200" y="-220" width="400" height="90" rx="20" fill="#1f4fc0"/><text y="-160" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#fff">${sub}</text><text y="90" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="#1a1a1a">${n}</text></g>`;

// ---------- 0 · gancho = capa: R9 em arrancada. A cada 0,5 s: arrancada → push-in no joelho → flash branco → rosto contraído ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  if (!end && b >= 3) { const k = l - 36, c = camBlock(k, len - 36, [{ s0: 1.0, s1: 1.1 }], 540, 900);
    return c.open + bg("bgH2", "#16244a", "#04060e") + glow(540, 900, 600, 600, 0.3, "#a8c8ff", "h2") + r9Close(l, { mouth: "shout", brow: -0.9, eyes: "closed" }) + c.close + SHADE(700, 0.4); }
  const push = end ? 1.0 + 0.08 * (1 - BZ.io(clamp(l / len))) : b === 0 ? 1.0 + 0.04 * (l / 12) : 1.04 + 0.9 * BZ.io(clamp((l - 12) / 10));
  const kp = clamp((push - 1) / 0.94), c = camBlock(l, len, [{ s0: push, s1: push, x0: 60 * kp, x1: 60 * kp, y0: -280 * kp, y1: -280 * kp }], 480, 1560);
  let s = bg("bgH", "#16244a", "#04060e") + Array.from({ length: 8 }, (_, i) => glow(80 + i * 140, 380 + 60 * (i % 2), 80, 80, 0.5, "#fff3c0", "fl" + i)).join("") + `<rect y="1250" width="1080" height="670" fill="#1f5a2a"/>`;
  s += r9run(l, 540, 1900, 1.4) + ball(620 + 10 * Math.sin(l * 0.6), 1870, 36);
  if (!end && b === 2) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.75 * Math.sin(Math.PI * clamp((l - 24) / 12)))}"/>`;
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · "Não o Cristiano. O brasileiro." → Roma, abril de 2000 ----------
function shRome(l, len) { const kc = Math.round(len * 0.45), cl = l >= kc, k = cl ? l - kc : l;
  if (!cl) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 950); return c.open + bg("bgN", "#1f4fc0", "#06123a") + r9Close(l, { mouth: "smile", brow: 0.3 }) + c.close + SHADE(700, 0.35) + tag("R9 · THE BRAZILIAN", l - 4, 1720, YEL); }
  const c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1, x0: -30, x1: 30 }], 540, 1100);
  return c.open + pitch("bgR") + c.close + SHADE(720, 0.35) + board("ROME · APRIL 2000", k, 1700); }

// ---------- 2 · final de copa, 1º jogo; meses fora: no banco, mão no joelho, calendário folheando ----------
function shBench(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l;
  if (!cl) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = pitch("bgB") + `<rect x="60" y="1300" width="960" height="200" rx="24" fill="#1a3a5a" opacity="0.9"/>` + whoV("front", { armL: [20, 60], armR: [30, 90], handR: "open", face: { mouth: "press", brow: -0.4, look: [0, 8] } }, C.r9, 540, 1800, 1.0) + brace(500, 1550, 1.0);
    return c.open + s + c.close + SHADE(720, 0.35) + board("CUP FINAL · 1st LEG", l, 1700); }
  const c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000), m = ["NOV", "DEC", "JAN", "FEB", "MAR", "APR"][Math.min(5, Math.floor(k / 6))];
  return c.open + bg("bgB2", "#3a3d48", "#0c0d10") + cal(540, 1000, 1.6, m, "1999–2000") + c.close + tag("MONTHS OUT", k - 2, 1720, YEL); }

// ---------- 3 · entra do banco; o estádio inteiro olha ----------
function shReturn(l, len) { const kc = Math.round(len * 0.4), cl = l >= kc, k = cl ? l - kc : l;
  if (!cl) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
    let s = pitch("bgS") + `<g transform="translate(540 1050)"><rect x="-120" y="-260" width="240" height="420" rx="20" fill="#14161c" stroke="#5a5f6a" stroke-width="8"/><text y="-80" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="#3cff8a">IN</text><text y="100" font-family="Barlow Condensed" font-weight="800" font-size="150" text-anchor="middle" fill="${RED}">OUT</text><rect x="-14" y="160" width="28" height="300" fill="#5a5f6a"/></g>`;
    return c.open + s + c.close + SHADE(720, 0.35); }
  const c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1400);
  return c.open + pitch("bgS2") + glow(540, 800, 600, 300, 0.4, "#fff3c0", "s2") + r9run(l, 540, 1900, 1.15, C.r9, { mouth: "smile", brow: 0.5 }) + c.close + SHADE(720, 0.35) + tag("THE RETURN", k - 2, 1720, YEL); }

// ---------- 4 · minutos depois, arranca contra a defesa… ----------
function shRun(l, len) { const u = clamp(l / len), c = camBlock(l, len, [{ s0: 1.0, s1: 1.25 }], 540, 1500);
  let s = pitch("bgU") + [260, 820].map((x, i) => whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "o", brow: 0.8 } }, C.laz, x + (i ? 1 : -1) * 120 * u, 1700 - 60 * u, 0.9 - 0.1 * u)).join("");
  s += r9run(l, 540, 1900, 1.15) + ball(620, 1870, 32);
  return c.open + s + c.close + SHADE(720, 0.35) + tag("MINUTES LATER", l - 4, 1720, YEL); }

// ---------- 5 · o joelho cede (zoom no joelho, freeze) → no chão, rosto contraído ----------
function shKnee(l, len) { const hold = l >= 4 && l < 22, lt = hold ? 4 : l >= 22 ? l - 18 : l, kd = 14, ln = len - 18;
  if (lt < kd) { const c = camBlock(lt, kd, [{ s0: 2.4, s1: 2.6, x0: 60, x1: 60, y0: -260, y1: -300 }], 480, 1560);
    let s = pitch("bgK") + r9run(lt + 3, 540, 1900, 1.15) + `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(hold ? 0.18 : 0)}"/>`;
    return c.open + s + c.close; }
  const k = lt - kd, c = camBlock(k, ln - kd, [{ s0: 1.2, s1: 1.3 }], 540, 1600);
  let s = pitch("bgK2") + `<rect width="1080" height="1920" fill="#000" fill-opacity="0.25"/><g transform="rotate(-80 940 1700)">` + whoV("front", { armL: [40, 140], armR: [40, 140], handL: "fist", handR: "fist", face: { mouth: "shout", brow: -0.9, eyes: "closed" } }, C.r9, 940, 1700, 0.9) + `</g>`;
  return c.open + s + c.close + SHADE(720, 0.35); }

// ---------- 6 · tendão totalmente rompido: maca saindo do campo → "e não é a pior parte" ----------
function shTorn(l, len) { const kc = Math.round(len * 0.6), cl = l >= kc, k = cl ? l - kc : l;
  if (!cl) { const u = clamp(l / kc), c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1, x0: 0, x1: -80 }], 540, 1400);
    let s = pitch("bgT") + `<g transform="translate(${f2(lerp(540, 820, u))} 1600)"><rect x="-260" y="-30" width="520" height="60" rx="14" fill="#f4f4f0" stroke="#9a9aa0" stroke-width="6"/><rect x="-280" y="20" width="20" height="120" fill="#5a5f6a"/><rect x="260" y="20" width="20" height="120" fill="#5a5f6a"/></g>`;
    s += `<g transform="translate(${f2(lerp(540, 820, u) - 540)} 0) rotate(-88 540 1580)">` + whoV("front", { armL: [20, 60], armR: [20, 60], face: { mouth: "press", brow: -0.8, eyes: "closed" } }, C.r9, 540, 1580, 0.8) + `</g>`;
    s += whoV("front", runFront(l * 0.3, { face: { mouth: "press", brow: 0.2 } }), C.med, lerp(220, 500, u), 1800, 0.9);
    return c.open + s + c.close + SHADE(720, 0.35) + board("TENDON TORN", l - 4, 1700, "#ff8a8a"); }
  const c = camBlock(k, len - kc, [{ s0: 1.2, s1: 1.3 }], 540, 900);
  return c.open + bg("bgT2", "#1a1a2a", "#04040a") + r9Close(l, { mouth: "press", brow: -0.6, look: [0, 8] }) + c.close + SHADE(700, 0.4); }

// ---------- 7 · perde a temporada inteira: quarto escuro, calendário parado, relógio lento ----------
function shSeason(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12 }], 540, 1000), a = l * 0.05;
  let s = bg("bgM", "#1a2a3a", "#04080c") + `<rect x="120" y="1250" width="840" height="240" rx="20" fill="#e8eef4" opacity="0.9"/><rect x="120" y="1200" width="200" height="90" rx="20" fill="#f4f4f0"/>` + cal(320, 760, 0.9, "—", "2000–01");
  s += `<g transform="translate(780 760)"><circle r="130" fill="#f4f4f0" stroke="#2a2d34" stroke-width="10"/><path d="M0,0 L0,-90" stroke="#14161c" stroke-width="10"/><path d="M0,0 L${f2(100 * Math.sin(a))},${f2(-100 * Math.cos(a))}" stroke="${RED}" stroke-width="8"/></g>`;
  return c.open + s + c.close + SHADE(720, 0.3) + tag("SEASON OVER", l - 6, 1720, "#9ac8ff"); }

// ---------- 8 · dois anos antes: final perdida em Paris (flashback, azulado) ----------
function shParis(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, c = cl ? camBlock(l - kc, len - kc, [{ s0: 1.6, s1: 1.75, y0: 0, y1: -30 }], 540, 800) : camBlock(l, kc, [{ s0: 1.0, s1: 1.15, x0: -30, x1: 30 }], 540, 950);
  return c.open + bg("bgP", "#2a3a5a", "#06080e") + `<g filter="url(#sat4)">` + r9Close(l, { M: C.r9y, mouth: "press", brow: -0.8, look: [0, 10] }) + `</g><rect width="1080" height="1920" fill="#3a6ad0" fill-opacity="0.12"/>` + c.close + SHADE(700, 0.4) + tag("PARIS · 1998", l - 4, 1720, "#9ac8ff"); }

// ---------- 9 · duelo: R9 × silhueta 7 ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.8 : 1.1, x0: sw ? 40 : -30, x1: sw ? -40 : 30 }], 540, sw ? 1000 : 1100);
  let s = `<rect width="540" height="1920" fill="${sw ? "#a88a00" : "#f7d117"}"/><rect x="540" width="540" height="1920" fill="${sw ? "#14161c" : "#3a3d48"}"/>`;
  s += whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "grin", brow: 0.4 } }, C.r9b, 270, 1980, 1.3) + `<g filter="url(#silDark)">` + who("back", { armL: [20, 10], armR: [20, 10] }, C.cr, 810, 1980, 1.3) + `</g><text x="810" y="1360" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="none" stroke="#f4f4f0" stroke-width="6">7</text>`;
  s += `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("R9 OR CR7?", l - 4, 1700, YEL); }

// ---------- 10 · junho de 2002, final: Brasil × Alemanha (R9 com o tufo na franja) ----------
const tuft = (cx, hy, S) => `<path d="M${f2(cx - 24 * S)},${f2(hy - 62 * S)} Q${f2(cx)},${f2(hy - 92 * S)} ${f2(cx + 22 * S)},${f2(hy - 62 * S)} Q${f2(cx)},${f2(hy - 54 * S)} ${f2(cx - 24 * S)},${f2(hy - 62 * S)}Z" fill="#14100c"/>`;
function shFinal(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l;
  if (!cl) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 950); return c.open + bg("bgF", "#f7d117", "#6a5200") + r9Close(l, { M: C.r9b, mouth: "grin", brow: 0.5 }) + tuft(540, 780, 2.9) + c.close + SHADE(700, 0.35) + board("JUNE 2002", l, 1700); }
  const c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
  let s = pitch("bgF2", ["#3a7ac0", "#9ad0f0"], ["#f7d117", "#f4f4f0", "#009b3a", "#14161c"]) + `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0" opacity="0.6"/>` + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "smile", brow: 0.4 } }, C.r9b, 300, 1900, 1.15) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.ger, 780, 1900, 1.15);
  return c.open + s + c.close + SHADE(720, 0.35) + board("BRAZIL vs GERMANY", k, 1700, YEL); }

// ---------- 11 · dois gols, campeão do mundo, dedo erguido → volta à arrancada (loop) ----------
const GX = 540, GY = 820;
function goalNet(bulge = 0) { let s = `<g transform="translate(${GX} ${GY})"><rect x="-330" y="-150" width="660" height="300" fill="#0c1a10" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${-330 + i * 55},-150 Q${-330 + i * 55},${f2(-10 + 40 * bulge)} ${-330 + i * 55},150" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  return s + `<path d="M-340,160 L-340,-160 L340,-160 L340,160" stroke="#f4f4f0" stroke-width="22" fill="none"/></g>`; }
function shGoals(l, len) { const kE = len - 28; if (l >= kE) return shHook(l - kE, 28, { end: true });
  const g = Math.min(2, Math.floor(l / 22));
  if (g < 2) { const k = l - g * 22, u = clamp((k - 4) / 10), c = camBlock(k, 22, [{ s0: g ? 1.3 : 1.0, s1: g ? 1.36 : 1.06 }], 540, g ? 1050 : 1150);
    let s = pitch("bgG" + g, ["#3a7ac0", "#9ad0f0"], ["#f7d117", "#f4f4f0", "#009b3a", "#14161c"]) + goalNet(u >= 1 ? Math.exp(-(k - 14) / 8) : 0) + whoV("front", { armL: [110, 10], armR: [110, 10], face: { mouth: "o", brow: 0.9 } }, C.gkg, g ? 720 : 360, GY + 140, 0.42);
    s += whoV("front", k < 4 ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, C.r9b, 540, 1900, 1.15) + ball(lerp(600, g ? 340 : 720, u), lerp(1840, GY + 60, u), lerp(30, 16, u));
    return c.open + s + c.close + SHADE(720, 0.35) + (u >= 1 ? board(g ? "2–0" : "1–0", k - 14, 1700, YEL) : ""); }
  const k = l - 44, c = camBlock(k, kE - 44, [{ s0: 1.0, s1: 1.12 }], 540, 1200);
  let s = pitch("bgG2", ["#3a7ac0", "#9ad0f0"], ["#f7d117", "#f4f4f0", "#009b3a", "#14161c"]) + whoV("front", { armL: [20, 10], armR: [168, 4], handR: "point", face: { mouth: "grin", brow: 0.6, look: [0, -6] } }, C.r9b, 540, 1900, 1.25);
  for (let i = 0; i < 30; i++) { const R = rng(1500 + i), y = (R() * 1920 + k * (6 + R() * 6)) % 1920; s += `<rect x="${f2(R() * 1080)}" y="${f2(y)}" width="16" height="26" fill="${i % 3 ? "#f7d117" : "#009b3a"}" transform="rotate(${f2(k * 8 + i * 30)} ${f2(R() * 1080)} ${f2(y)})"/>`; }
  return c.open + s + c.close + SHADE(720, 0.35) + board("WORLD CHAMPION", k - 2, 1700, YEL); }

const S = { rome: q(SEG[1][0]) - 2, bench: q(SEG[2][0]) - 2, ret: q(SEG[3][0]) - 2, run: q(SEG[4][0]) - 2, knee: q(SEG[5][0]) - 2, torn: q(SEG[6][0]) - 2, seas: q(SEG[7][0]) - 2, paris: q(SEG[8][0]) - 2, duel: q(SEG[9][0]) - 2, fin: q(SEG[10][0]) - 2, goals: q(SEG[11][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("HOW DID HE", 99, { size: 124, y: 320, maxW: 900 }) + textStatic("COME BACK?", 0, { size: 124, y: 320 + 120, maxW: 900 }).replace(/#b8f135/gi, YEL);
  if (f < S.rome) { sc = shHook(f, S.rome); tx = title(); }
  else if (f < S.bench) sc = shRome(f - S.rome, S.bench - S.rome);
  else if (f < S.ret) sc = shBench(f - S.bench, S.ret - S.bench);
  else if (f < S.run) sc = shReturn(f - S.ret, S.run - S.ret);
  else if (f < S.knee) sc = shRun(f - S.run, S.knee - S.run);
  else if (f < S.torn) sc = shKnee(f - S.knee, S.torn - S.knee);
  else if (f < S.seas) sc = shTorn(f - S.torn, S.seas - S.torn);
  else if (f < S.paris) sc = shSeason(f - S.seas, S.paris - S.seas);
  else if (f < S.duel) sc = shParis(f - S.paris, S.duel - S.paris);
  else if (f < S.fin) sc = shDuel(f - S.duel, S.fin - S.duel);
  else if (f < S.goals) sc = shFinal(f - S.fin, S.goals - S.fin);
  else sc = shGoals(f - S.goals, N - S.goals);
  if (f >= S.rome && f < S.goals) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.goals) { const l = f - S.goals, kE = N - S.goals - 28; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[11].toUpperCase(), 0, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
