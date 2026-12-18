// Football Mythos · #53 "Ronaldo's name vanished from the team sheet." — PRINCIPAL (~35 s, loop)
// Final da Copa de 1998 (Brasil 0–3 França, Paris): convulsão no hotel horas antes, hospital para exames, primeira escalação sem ele,
// liberado pelos médicos, nome de volta, jogou abaixo do normal. Tom respeitoso: nada de diagnóstico; a convulsão não é mostrada,
// só a reação dos companheiros. Camisas lisas, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { walkTense } from "./poses_fm.mjs";

export const TXT0 = ["Ronaldo's name vanished from the team sheet.", "1998 World Cup final. Brazil against France, in Paris.", "Brazil's number nine is the best player on earth.", "Hours before kickoff, he collapses at the team hotel.", "A convulsion. Then he's rushed to hospital for tests.", "The first team sheet goes out, without him.", "Minutes before kickoff, doctors clear him. His name goes back in.", "He plays. But he's a shadow. Brazil lose three–nil.", "Brave to play him… or a huge mistake?"];
export const PLAN = [[0.08, 3.17], [3.67, 8.3], [8.8, 11.63], [12.93, 16.41], [16.91, 19.91], [20.41, 22.44], [22.94, 26.52], [27.02, 30.78], [31.73, 34.04]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).r98, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).r98; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.3 * 24);
const T = { vs: 6.1, face9: 10.3, bed: 14.3, rush: 18.1, back: 25.0, score: 29.5 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[3][0]) - 2, silence: [q(SEG[2][1]) + 4, q(SEG[3][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 20]];
export let DOODLE = 0;
const C = castL1Plain("p53_r98");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", YEL = "#f7d117", RED = "#e0261c";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 2, 4, 2, 3, 4, 3, 99];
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
// súmula datilografada: linhas genéricas (barras) e só a linha "9 — RONALDO" legível. strike = risco vermelho 0..1; gone = some (0..1); typed = letras datilografadas (0..1)
function sheet(cx, cy, sc, rot, o = {}) { const strike = o.strike ?? 0, gone = o.gone ?? 0, typed = o.typed ?? 1, blank = !!o.blank;
  let s = `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(sc)})">`;
  s += `<rect x="-330" y="-430" width="660" height="860" rx="6" fill="#000" fill-opacity="0.35" transform="translate(14 18)"/><rect x="-330" y="-430" width="660" height="860" rx="6" fill="#f4dc96" stroke="#c9a85a" stroke-width="4"/>`;
  s += `<text x="0" y="-350" font-family="monospace" font-weight="700" font-size="46" text-anchor="middle" fill="#2a2620">TEAM SHEET</text><line x1="-270" y1="-318" x2="270" y2="-318" stroke="#2a2620" stroke-width="4"/>`;
  for (let i = 0; i < 11; i++) { const y = -270 + i * 62; if (i === 8) continue; const R = rng(530 + i);
    s += `<text x="-270" y="${y}" font-family="monospace" font-weight="700" font-size="36" fill="#3a352c">${[1, 2, 3, 4, 5, 6, 8, 18, 9, 10, 20][i]}</text><rect x="-200" y="${y - 26}" width="${f2(220 + R() * 200)}" height="22" rx="4" fill="#8a826f" fill-opacity="0.55"/>`; }
  const y9 = -270 + 8 * 62, word = "9 — RONALDO", nch = blank ? 0 : Math.round(word.length * typed);
  s += `<rect x="-300" y="${y9 - 52}" width="600" height="72" rx="8" fill="${YEL}" fill-opacity="${f2(0.35 * (1 - gone))}"/>`;
  if (nch > 0) s += `<text x="-270" y="${y9}" font-family="monospace" font-weight="700" font-size="48" fill="#1c1914" fill-opacity="${f2(1 - gone)}">${word.slice(0, nch)}</text>`;
  if (strike > 0) { const w = 540 * BZ.out(clamp(strike)); s += `<path d="M-280,${y9 - 14} q${f2(w * 0.5)},-10 ${f2(w)},4" stroke="${RED}" stroke-width="16" stroke-linecap="round" fill="none" opacity="${f2(1 - gone * 0.6)}"/>`; }
  return s + `</g>`; }
// rosto do Ronaldo de frente, olhar perdido (gancho/loop)
function r9Face(l, o = {}) { const blink = o.blink ? { eyes: "closed" } : {};
  return face(C.r9, { mouth: o.mouth ?? "press", brow: o.brow ?? -0.2, look: o.look ?? [-10, 6], ...blink }, l, { s: o.s ?? 3.4, hy: o.hy ?? 760 }).svg; }

// ---------- 0 · gancho = capa: rosto + súmula em primeiro plano; a cada ~0,5 s algo muda: risco (4–16) → pisca (18–21) → push-in → corte p/ súmula, a linha some ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 40) { const k = l - 40, c = camBlock(k, len - 40, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    return c.open + night("bgS", "#0a1f78", "#2a4fc0") + sheet(540, 1200, 1.35, -3, { strike: 1, gone: clamp((k - 6) / 24) }) + dust(l, 10) + c.close + SHADE(700, 0.4); }
  const tail = end ? clamp((l - (len - 16)) / 12) : 0;
  const push = end ? (l < 30 ? 1.5 : 1.07 - 0.07 * BZ.io(clamp((l - (len - 20)) / 19))) : 1.0 + 0.07 * BZ.io(clamp(l / 40));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.11), x1: 4 * Math.sin(l * 0.11) }], 540, end && l < 30 ? 1500 : 1100);
  const strike = end ? 1 - tail : clamp((l - 2) / 12);
  return c.open + night("bgH", "#0d1222", "#1f2a48") + glow(540, 900, 520, 520, 0.35, "#f7d117", "h") + r9Face(l, { blink: !end && l >= 18 && l < 21, look: [-10 + (end ? 6 * Math.sin(l * 0.08) * (1 - tail) : 0), 6] }) +
    sheet(560, 1560, 0.78, -6, { strike }) + (!end && l < 24 ? pen(560, 1560, 0.78, -6, strike, l) : "") + dust(l, 12) + c.close + SHADE(700, 0.4); }
// caneta que faz o risco (só no gancho): ponta segue o fim do risco e sai de quadro depois
function pen(cx, cy, sc, rot, u, l) { const y9 = -270 + 8 * 62 - 14, x = -280 + 540 * BZ.out(clamp(u)) + (l > 14 ? (l - 14) * 40 : 0), y = y9 - (l > 14 ? (l - 14) * 30 : 0);
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(sc)}) translate(${f2(x)} ${f2(y)}) rotate(-35)"><rect x="-14" y="-300" width="28" height="280" rx="12" fill="#c81e1e" stroke="#5a0a0a" stroke-width="5"/><path d="M-14,-20 L0,12 L14,-20 Z" fill="#2a2620"/></g>`; }

// ---------- 1 · Paris 1998: estádio à noite, amarelo × azul → os dois times frente a frente ----------
function shParis(l, len, kV) {
  if (l < kV) { const c = camBlock(l, kV, [{ s0: 1.0, s1: 1.08, x0: -20, x1: 20 }], 540, 1000);
    let s = night("bgP", "#070b1c", "#14204a") + crowd(-20, 520, 560, 760, [YEL, "#2a9a4a", "#f4f4f0"], 21, l, 1.2, 10, 26) + crowd(540, 520, 560, 760, ["#1a3c8f", "#f4f4f0", RED], 22, l, 1.2, 10, 26) + floodlights(l, 360, 4, 0.9);
    s += `<rect y="1280" width="1080" height="640" fill="#2f8a3a"/>` + Array.from({ length: 4 }, (_, i) => `<rect y="${1280 + i * 160}" width="1080" height="80" fill="#3a9a40" fill-opacity="0.6"/>`).join("") + `<line x1="540" y1="1280" x2="540" y2="1920" stroke="#f4f4f0" stroke-width="8"/>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("PARIS · 1998", l - 3, 1640, LIME); }
  const k = l - kV, c = camBlock(k, len - kV, [{ s0: 1.04, s1: 1.12 }], 540, 1250);
  let s = night("bgV", "#0a0f26", "#1c2a5a") + floodlights(l, 300, 3, 0.8) + `<rect y="1500" width="1080" height="420" fill="#2f8a3a"/>`;
  s += whoV("front", { armL: [8, -14], armR: [8, -14], face: { mouth: "press", brow: 0.3, look: [12, 0] } }, C.r9, 290, 1880, 1.4) + whoV("front", { armL: [8, -14], armR: [8, -14], face: { mouth: "press", brow: 0.5, look: [-12, 0] } }, C.fra, 790, 1880, 1.4);
  s += `<text x="540" y="${f2(1150 - 10 * BZ.out(clamp(k / 8)))}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="#f4f4f0" fill-opacity="${f2(BZ.out(clamp(k / 8)))}">×</text>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("THE FINAL", k - 2, 1720, LIME); }

// ---------- 2 · o melhor do mundo: aquecimento com embaixadinhas → close sorrindo ----------
function shBest(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.06 }], 540, 1200), ph = (l % 14) / 14, by = 1830 - 330 * 4 * ph * (1 - ph);
    let s = night("bgB", "#16306a", "#3a6ab0") + glow(540, 900, 600, 600, 0.35, "#ffffff", "b") + `<rect y="1640" width="1080" height="280" fill="#2f8a3a"/>`;
    s += whoV("front", { armL: [26, -20], armR: [26, -20], liftR: l % 14 < 4 ? 30 : 0, face: { mouth: "grin", brow: 0.5, look: [0, 10] } }, C.r9, 540, 1880, 1.4);
    s += `<circle cx="${f2(640 + 6 * Math.sin(l))}" cy="${f2(by)}" r="34" fill="#f4f4f0" stroke="#1c1c1c" stroke-width="5"/><path d="M${f2(626)},${f2(by - 8)} l14,-12 l14,12 l-6,16 h-16 z" transform="translate(${f2(6 * Math.sin(l))} 0)" fill="#1c1c1c"/>`;
    return c.open + s + dust(l) + c.close + SHADE(700, 0.4) + tag("Nº 9", l - 3, 1640, YEL); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.02, s1: 1.1 }], 540, 1050);
  return c.open + night("bgB2", "#16306a", "#3a6ab0") + glow(540, 860, 560, 560, 0.4, "#ffffff", "b2") + face(C.r9, { mouth: k > 30 ? "smile" : "grin", brow: 0.5, look: [4 * Math.sin(k * 0.1), 0] }, l, { s: 3.2, hy: 820 }).svg + dust(l) + c.close + SHADE(700, 0.4) + tag("BEST ON EARTH", k - 2, 1720, LIME); }

// ---------- 3 · hotel: relógio (horas antes) → companheiros em volta da cama, preocupados (sem mostrar a convulsão) ----------
function room(l) { return night("bgR", "#0e1124", "#2a2240") + `<rect x="700" y="300" width="300" height="420" fill="#1a2a55" stroke="#3a3a5a" stroke-width="14"/>` + Array.from({ length: 12 }, (_, i) => { const R = rng(90 + i); return `<circle cx="${f2(720 + R() * 260)}" cy="${f2(330 + R() * 360)}" r="${f2(2 + R() * 3)}" fill="#ffe9a8" fill-opacity="${f2(0.4 + 0.4 * Math.abs(Math.sin(l * 0.1 + i)))}"/>`; }).join("") + `<rect y="1300" width="1080" height="620" fill="#3a2a2a"/>`; }
function shHotel(l, len, kB) {
  if (l < kB) { const c = camBlock(l, kB, [{ s0: 1.0, s1: 1.1 }], 540, 1000), a = l * 0.5;
    let s = room(l) + `<circle cx="420" cy="900" r="250" fill="#f1ead8" stroke="#2a2620" stroke-width="16"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="${f2(420 + 215 * Math.sin(i * Math.PI / 6))}" y1="${f2(900 - 215 * Math.cos(i * Math.PI / 6))}" x2="${f2(420 + 235 * Math.sin(i * Math.PI / 6))}" y2="${f2(900 - 235 * Math.cos(i * Math.PI / 6))}" stroke="#2a2620" stroke-width="8"/>`).join("");
    s += `<line x1="420" y1="900" x2="${f2(420 + 130 * Math.sin(a * 0.08))}" y2="${f2(900 - 130 * Math.cos(a * 0.08))}" stroke="#2a2620" stroke-width="16" stroke-linecap="round"/><line x1="420" y1="900" x2="${f2(420 + 190 * Math.sin(a))}" y2="${f2(900 - 190 * Math.cos(a))}" stroke="${RED}" stroke-width="8" stroke-linecap="round"/><circle cx="420" cy="900" r="16" fill="#2a2620"/>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("HOURS BEFORE", l - 3, 1640, LIME); }
  const k = l - kB, c = camBlock(k, len - kB, [{ s0: 1.0, s1: 1.07 }], 540, 1150);
  let s = room(l);
  s += whoV("front", { armL: [30, -60], armR: [10, -20], headRot: -8 + 3 * Math.sin(k * 0.1), face: { mouth: "o", brow: 0.9, look: [8, 18] } }, C.tm1, 290, 1720, 1.3);
  s += whoV("front", { armL: [10, -20], armR: [30, -60], headRot: 8 - 3 * Math.sin(k * 0.12), face: { mouth: "sad", brow: 0.9, look: [-8, 18] } }, C.tm2, 800, 1720, 1.3);
  s += `<rect x="80" y="1300" width="920" height="340" rx="30" fill="#e8e2d2"/><rect x="80" y="1390" width="920" height="300" rx="30" fill="#7a8cc0"/><ellipse cx="540" cy="1340" rx="170" ry="60" fill="#f6f2e6"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("TEAM HOTEL", k - 2, 1720); }

// ---------- 4 · monitor (batimento) → corredor de hospital correndo, maca passando ----------
function shHosp(l, len, kR) {
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.0, s1: 1.12 }], 540, 950);
    let s = night("bgM", "#06120f", "#0d2a24") + `<rect x="120" y="620" width="840" height="600" rx="30" fill="#0a1a16" stroke="#2a4a40" stroke-width="12"/>`, d = "";
    for (let x = 0; x <= 760; x += 8) { const u = ((x + l * 14) % 240) / 240; const y = u > 0.42 && u < 0.46 ? -170 : u > 0.46 && u < 0.5 ? 90 : 0; d += `${x ? "L" : "M"}${160 + x},${920 + y} `; }
    s += `<path d="${d}" stroke="#4dffa0" stroke-width="8" fill="none" stroke-linejoin="round"/>` + glow(540, 920, 420, 240, 0.25, "#4dffa0", "m");
    return c.open + s + c.close + SHADE(700, 0.4); }
  const k = l - kR, c = camBlock(k, len - kR, [{ s0: 1.0, s1: 1.1 }], 540, 960);
  let s = night("bgC", "#0f2a2a", "#2c5a58") + `<polygon points="0,1920 380,1100 700,1100 1080,1920" fill="#9ab8b0"/><polygon points="0,0 380,820 700,820 1080,0" fill="#1a3a3a"/>`;
  for (let i = 0; i < 6; i++) { const u = ((i / 6 + k * 0.045) % 1), z = u * u, w = lerp(60, 900, z), y = lerp(830, -200, z); s += `<rect x="${f2(540 - w / 2)}" y="${f2(y)}" width="${f2(w)}" height="${f2(lerp(10, 120, z))}" fill="#f4fff8" fill-opacity="${f2(0.4 + 0.5 * z)}"/>`; }
  const sx = lerp(-400, 1500, clamp(k / (len - kR)));
  s += `<g transform="translate(${f2(sx)} 1380) scale(1.3)"><rect x="-300" y="-50" width="600" height="80" rx="20" fill="#f4f4f0"/><rect x="-280" y="-90" width="460" height="60" rx="25" fill="#6ab0a0"/><circle cx="-230" cy="80" r="28" fill="#2a2a2a"/><circle cx="230" cy="80" r="28" fill="#2a2a2a"/></g>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("HOSPITAL", k - 2, 1720, LIME); }

// ---------- 5 · a primeira escalação sai sem ele ----------
function shSheet(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.18 }], 540, 1280);
  return c.open + night("bgS1", "#0a1f78", "#2a4fc0") + sheet(540, 1150, 1.4, 2, { strike: clamp((l - 8) / 12) }) + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("SCRATCHED", l - 18, 1720, RED); }

// ---------- 6 · médicos liberam (o médico acena que sim) → nome datilografado de novo ----------
function shBack(l, len, kB) {
  if (l < kB) { const c = camBlock(l, kB, [{ s0: 1.02, s1: 1.1 }], 540, 1050), nod = 30 * Math.max(0, Math.sin(l * 0.35)) * clamp((l - 10) / 8);
    return c.open + night("bgD", "#7fdcc4", "#2a9a86") + face(C.doc, { mouth: l > 24 ? "smile" : "press", brow: 0.3, look: [0, 4] }, l, { s: 3.0, hy: 840 + nod }).svg + c.close + SHADE(700, 0.4) + tag("CLEARED", l - 14, 1720, LIME); }
  const k = l - kB, c = camBlock(k, len - kB, [{ s0: 1.25, s1: 1.35 }], 540, 1650);
  return c.open + night("bgS2", "#0a1f78", "#2a4fc0") + sheet(540, 1150, 1.4, 2, { strike: 0, typed: clamp((k - 2) / 22) }) + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("BACK IN", k - 24, 1420, LIME); }

// ---------- 7 · ele joga, mas é uma sombra → placar 0–3 ----------
function shShadow(l, len, kS) {
  if (l < kS) { const c = camBlock(l, kS, [{ s0: 1.0, s1: 1.06, x0: 20, x1: -20 }], 540, 1100);
    let s = night("bgW", "#101630", "#2a3460") + floodlights(l, 280, 3, 0.5) + `<rect y="1450" width="1080" height="470" fill="#24603a"/>`;
    s += `<ellipse cx="${f2(560)}" cy="1890" rx="240" ry="34" fill="#000" fill-opacity="0.45"/>` + whoV("front", walkTense(l * 0.09, { headRot: 4, face: { mouth: "press", brow: -0.4, look: [0, 14] } }), C.r9, 540, 1890, 1.4);
    s += `<rect width="1080" height="1920" fill="#2a3460" fill-opacity="0.28"/>`;
    return c.open + s + dust(l, 18, "#c8d0e8") + c.close + SHADE(700, 0.4) + tag("A SHADOW", l - 3, 1640); }
  const k = l - kS, c = camBlock(k, len - kS, [{ s0: 1.0, s1: 1.14, x0: -15, x1: 15 }], 540, 1000), u3 = clamp((k - 10) / 8);
  let s = night("bgSc", "#070a16", "#18203e") + `<rect x="90" y="700" width="900" height="420" rx="24" fill="#0b0e14" stroke="#3a4258" stroke-width="12"/>`;
  s += `<text x="300" y="830" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="${YEL}">BRA</text><text x="780" y="830" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#6a8cff">FRA</text>`;
  s += `<text x="300" y="1060" font-family="Barlow Condensed" font-weight="800" font-size="230" text-anchor="middle" fill="#f4f4f0">0</text><text x="540" y="1040" font-family="Barlow Condensed" font-weight="800" font-size="160" text-anchor="middle" fill="#f4f4f0">–</text>`;
  s += `<text x="780" y="1060" font-family="Barlow Condensed" font-weight="800" font-size="${f2(230 * (1 + 0.12 * Math.sin(Math.PI * u3)))}" text-anchor="middle" fill="#f4f4f0">${k < 10 ? 2 : 3}</text>` + glow(780, 980, 220, 200, (0.25 + 0.1 * Math.sin(k * 0.4)) * u3, "#6a8cff", "sc") + `<rect x="${f2(-300 + ((k * 22) % 1700))}" y="700" width="120" height="420" fill="#ffffff" fill-opacity="0.07" transform="skewX(-15)"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("FINAL SCORE", k - 2, 1720, LIME); }

const S = { paris: q(SEG[1][0]) - 2, best: q(SEG[2][0]) - 2, hotel: q(SEG[3][0]) - 2, hosp: q(SEG[4][0]) - 2, sheet: q(SEG[5][0]) - 2, back: q(SEG[6][0]) - 2, shadow: q(SEG[7][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.paris) { sc = shHook(f, S.paris); tx = textStatic("THE NAME THAT", 99, { size: 120, y: 370, maxW: 900 }) + textStatic("VANISHED", 0, { size: 120, y: 370 + 114, maxW: 900 }).replace(/#b8f135/gi, YEL); }
  else if (f < S.best) sc = shParis(f - S.paris, S.best - S.paris, q(T.vs) - S.paris);
  else if (f < S.hotel) sc = shBest(f - S.best, S.hotel - S.best, q(T.face9) - S.best);
  else if (f < S.hosp) sc = shHotel(f - S.hotel, S.hosp - S.hotel, q(T.bed) - S.hotel);
  else if (f < S.sheet) sc = shHosp(f - S.hosp, S.sheet - S.hosp, q(T.rush) - S.hosp);
  else if (f < S.back) sc = shSheet(f - S.sheet, S.back - S.sheet);
  else if (f < S.shadow) sc = shBack(f - S.back, S.shadow - S.back, q(T.back) - S.back);
  else if (f < S.end) sc = shShadow(f - S.shadow, S.end - S.shadow, q(T.score) - S.shadow);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.paris) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("BRAVE|OR A MISTAKE?", 1, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.08"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
