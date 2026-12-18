// Football Mythos · #37 "Spain had the papers ready. For Messi." — PRINCIPAL (~43 s, loop)
// 2004: a base espanhola queria o garoto do Barcelona; a 1ª carta da AFA escreve "LEONEL MECCI"; aviso de que a Espanha ia convocá-lo;
// amistoso Sub-20 contra o Paraguai (29/06/2004, ~500 pessoas), ele entra e marca, 8–0. Camisas lisas, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { runFront } from "./poses_fm.mjs";

export const TXT0 = ["Spain had the papers ready. For Messi.", "2004. He's a teenager at Barcelona's academy. Spain's youth coaches want him.", "Argentina barely know him. Their first letter even spells his name wrong.", "Then a warning reaches Buenos Aires: Spain are about to call him up.", "One official game would make him Argentine forever. So they arrange one. Fast.", "June 29, 2004. Under-20s against Paraguay. About 500 people watch.", "The 17-year-old comes off the bench and scores. 8–0.", "Spain never get another chance.", "Messi for Spain: even more trophies, or fewer?"];
export const PLAN = [[0.08, 2.7], [3.1, 9.1], [9.5, 13.77], [14.17, 18.39], [18.79, 23.93], [24.33, 30.03], [30.93, 35.03], [35.43, 37.17], [38.07, 41.61]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).mespa, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).mespa; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.2 * 24);
const T = { coaches: 6.2, letter: 11.2, folder: 16.3, fast: 21.3, board: 27.2, shot: 32.4, net: 33.6 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[6][0]) - 2, silence: [q(SEG[5][1]) + 4, q(SEG[6][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 18]];
export let DOODLE = 0;
const C = castL1Plain("p37_mespa");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", AMB = "#ffb22e", RED = "#c8102e", CEL = "#75aadb", GAR = "#a3123a", BLU = "#1a3f8f";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 2, 5, 6, 6, 3, 7, 3, 99];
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

// arquibancada branca; up = 0 sentados → 1 de pé (os pontos sobem e começam a "bater palmas", piscando)
function stand(l, up, y0 = 380, h = 900, seed = 70) { let s = ""; const R = rng(seed);
  for (let r = 0; r < 26; r++) for (let c = 0; c < 30; c++) { const x = c * 37 + (r % 2) * 18 + R() * 8, y = y0 + r * (h / 26) - up * 18 * (0.5 + R()), clap = up > 0.3 && ((l + r * 3 + c * 7) % 6 < 3);
    s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(9 + (clap ? 2 : 0))}" fill="${R() < 0.82 ? "#f4f4f0" : (R() < 0.5 ? "#2a3a8a" : "#c8b27a")}" fill-opacity="${f2(0.55 + 0.4 * R())}"/>`; }
  return s; }

// placar de LED âmbar (gancho e loop): minuto + placar
function led(l, min, a, b, o = {}) { const sc = o.sc ?? 1, blink = (l % 24) < 16;
  let s = `<g transform="translate(540 ${o.y ?? 1180}) scale(${sc})"><rect x="-470" y="-330" width="940" height="660" rx="30" fill="#07080c" stroke="#2a2e38" stroke-width="16"/>`;
  for (let r = 0; r < 22; r++) for (let c = 0; c < 31; c++) s += `<circle cx="${-450 + c * 30}" cy="${-310 + r * 30}" r="4" fill="#1a1510"/>`;
  s += `<text x="0" y="-120" font-family="Barlow Condensed" font-weight="800" font-size="190" text-anchor="middle" fill="${AMB}" fill-opacity="${o.minOp ?? (blink ? 1 : 0.85)}">${min}</text>`;
  s += `<text x="0" y="200" font-family="Barlow Condensed" font-weight="800" font-size="290" text-anchor="middle" fill="${AMB}">${a}–${b}</text>` + `</g>` + glow(540, o.y ?? 1180, 520 * sc, 380 * sc, 0.25, AMB, "led" + (o.id ?? ""));
  return s; }
function pitchBg(id, a = "#0b1440", b = "#26357a") { return night(id, a, b) + floodlights(FR, 260, 3, 0.7) + `<rect y="1450" width="1080" height="470" fill="#2f8a3a"/>` + Array.from({ length: 3 }, (_, i) => `<rect y="${1450 + i * 160}" width="1080" height="80" fill="#3a9a40" fill-opacity="0.6"/>`).join(""); }

// camisa vermelha pendurada no cabide, de costas, "MESSI" (gancho/loop e armário)
function shirt(cx, cy, sc, sw = 0, o = {}) { let s = `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(sw)}) scale(${f2(sc)})">`;
  s += `<path d="M0,-420 q0,-40 30,-40 q30,0 30,30" stroke="#c8c8c8" stroke-width="12" fill="none"/><path d="M-260,-340 L0,-400 L260,-340" stroke="#8a6a3a" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-90,-380 Q0,-340 90,-380 L250,-320 L380,-120 L270,-50 L220,-130 L220,360 Q0,390 -220,360 L-220,-130 L-270,-50 L-380,-120 L-250,-320 Z" fill="${RED}" stroke="#5a0410" stroke-width="10"/>`;
  s += `<path d="M-90,-380 Q0,-350 90,-380" stroke="#f2c400" stroke-width="16" fill="none"/><path d="M-220,-130 Q-150,-80 -200,40" stroke="#8a0a1c" stroke-width="10" fill="none" opacity="0.6"/>`;
  s += `<text x="0" y="-150" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#f2c400" letter-spacing="6">MESSI</text>`;
  s += `<path d="M220,-130 L220,360 Q0,390 -220,360" fill="none" stroke="#000" stroke-opacity="0.15" stroke-width="30"/>` + `</g>`;
  return s; }
function shHook(l, len, o = {}) { const end = !!o.end, tail = end ? clamp((l - (len - 16)) / 12) : 0;
  if (end && l < 30) { const c = camBlock(l, 30, [{ s0: 1.5, s1: 1.6 }], 540, 900); return c.open + night("bgHe", "#0e0a12", "#2a1018") + shirt(540, 1150, 1.25, 2 * Math.sin(l * 0.12)) + c.close + SHADE(700, 0.4); }
  const push = end ? 1.06 - 0.06 * BZ.io(tail) : 1.0 + 0.08 * BZ.out(clamp(l / len)) + 0.04 * clamp(l / len);
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.13), x1: 4 * Math.sin(l * 0.13) }], 540, 1150);
  return c.open + night("bgH", "#0e0a12", "#2a1018") + glow(540, 1100, 520, 600, 0.35, "#ffb0a0", "h") + shirt(540, 1180, 1.25, 3 * Math.sin(l * 0.12)) + dust(l, 12, "#ffd0c0") + c.close + SHADE(700, 0.4); }

// ---------- 1 · 2004, o garoto na base do Barcelona (dribles no treino) → técnicos espanhóis de olho ----------
function cones(l) { return [220, 420, 620, 820].map((x, i) => `<path d="M${x - 24},${1700 - (i % 2) * 60} l24,-60 l24,60 z" fill="#ff7a1a" stroke="#8a3a0a" stroke-width="5"/>`).join(""); }
function shAcademy(l, len, kC) {
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.0, s1: 1.08, x0: -20, x1: 20 }], 540, 1250), x = 540 + 260 * Math.sin(l * 0.07);
    let s = night("bgA", "#4a7ac0", "#a8c8e8") + `<rect y="1250" width="1080" height="670" fill="#2f8a3a"/>` + Array.from({ length: 4 }, (_, i) => `<rect y="${1250 + i * 170}" width="1080" height="85" fill="#3a9a40" fill-opacity="0.6"/>`).join("") + cones(l);
    s += whoV("front", runFront(l * 0.35, { face: { mouth: "smile", brow: 0.3, look: [0, 10] } }), C.kid, x, 1880, 1.25) + `<circle cx="${f2(x + 40 * Math.cos(l * 0.3))}" cy="1860" r="26" fill="#fff" stroke="#111" stroke-width="5"/>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("BARCELONA · 2004", l - 3, 1640, LIME); }
  const k = l - kC, c = camBlock(k, len - kC, [{ s0: 1.02, s1: 1.1 }], 540, 1100);
  let s = night("bgA2", "#4a7ac0", "#a8c8e8") + `<rect y="1450" width="1080" height="470" fill="#2f8a3a"/>`;
  s += whoV("front", { armL: [40, -80], armR: [8, -20], handL: "fist", face: { mouth: "press", brow: 0.6, look: [14, 0] } }, C.co1, 330, 1940, 1.45) + whoV("front", { armL: [8, -20], armR: [40, -80], handR: "fist", face: { mouth: k % 30 < 15 ? "o" : "smile", brow: 0.7, look: [-14, 0] } }, C.co2, 760, 1940, 1.45);
  s += `<rect x="${f2(410 + 6 * Math.sin(k * 0.2))}" y="1160" width="110" height="150" rx="8" fill="#f4f0e4" stroke="#6a6050" stroke-width="5"/><line x1="430" y1="1200" x2="500" y2="1200" stroke="#888" stroke-width="5"/><line x1="430" y1="1230" x2="490" y2="1230" stroke="#888" stroke-width="5"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("SPAIN'S COACHES", k - 2, 1720, LIME); }

// ---------- 2 · a Argentina mal o conhece → a carta com o nome errado ----------
function shLetter(l, len, kL) {
  if (l < kL) { const c = camBlock(l, kL, [{ s0: 1.0, s1: 1.22, x0: -30, x1: 30 }], 540, 1000);
    let s = night("bgL", "#2a3a5a", "#6a8ab0") + `<rect y="1500" width="1080" height="420" fill="#5a3a2a"/>`;
    s += face(C.afa, { mouth: l % 24 < 12 ? "press" : "o", brow: 0.2, look: [10 * Math.sin(l * 0.15), 6] }, l, { s: 2.8, hy: 880, rot: 6 * Math.sin(l * 0.1) }).svg + `<text x="760" y="760" font-family="Barlow Condensed" font-weight="800" font-size="200" fill="${CEL}" fill-opacity="${f2(0.5 + 0.5 * Math.sin(l * 0.3))}">?</text>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("WHO?", l - 3, 1720, LIME); }
  const k = l - kL, c = camBlock(k, len - kL, [{ s0: 1.0, s1: 1.25 }], 540, 1150), n = Math.min(12, Math.floor(k / 2));
  let s = night("bgL2", "#3a2a1a", "#6a4a2a") + `<g transform="rotate(-4 540 1100)"><rect x="160" y="620" width="760" height="980" rx="8" fill="#f4ecd8" stroke="#b8a888" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) if (i !== 4) s += `<rect x="220" y="${700 + i * 90}" width="${f2(520 + 60 * Math.sin(i))}" height="20" rx="6" fill="#a89a80" fill-opacity="0.7"/>`;
  s += `<text x="230" y="1095" font-family="monospace" font-weight="700" font-size="74" fill="#1c1914">${"LEONEL MECCI".slice(0, n)}</text>`;
  if (k > 26) s += `<ellipse cx="540" cy="1070" rx="${f2(330 * BZ.out(clamp((k - 26) / 8)))}" ry="80" fill="none" stroke="${RED}" stroke-width="12"/>`;
  s += `</g>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("\"LEONEL MECCI\"", k - 2, 1720, LIME); }

// ---------- 3 · o aviso chega a Buenos Aires: telefone tocando → pasta "papers ready" ----------
function shPhone(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.12 }], 540, 1150), ring = (l % 12) < 6 ? 5 * Math.sin(l * 0.9) : 0;
    let s = night("bgP", "#1a2a4a", "#4a6a9a") + `<rect y="1300" width="1080" height="620" fill="#6a4a30"/>`;
    s += `<g transform="translate(540 1200) rotate(${f2(ring)})"><rect x="-230" y="-60" width="460" height="200" rx="40" fill="#1c1c22"/><path d="M-260,-80 q0,-90 90,-90 h340 q90,0 90,90 v40 h-120 v-40 h-280 v40 h-120 z" fill="#2a2a32"/><circle cx="0" cy="40" r="70" fill="#3a3a44" stroke="#111" stroke-width="6"/></g>`;
    if ((l % 12) < 6) s += `<path d="M300,950 q-40,-60 0,-120 M240,980 q-70,-100 0,-200 M780,950 q40,-60 0,-120 M840,980 q70,-100 0,-200" stroke="${AMB}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("BUENOS AIRES", l - 3, 1720, LIME); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.02, s1: 1.14 }], 540, 1150);
  let s = night("bgP2", "#3a0a12", "#7a1a22") + `<g transform="rotate(${f2(-3 + 1.5 * Math.sin(k * 0.1))} 540 1150)"><rect x="200" y="760" width="680" height="820" rx="16" fill="#c8102e" stroke="#5a0410" stroke-width="8"/><rect x="250" y="700" width="260" height="90" rx="14" fill="#c8102e" stroke="#5a0410" stroke-width="8"/>`;
  s += `<rect x="260" y="880" width="560" height="580" fill="#f4ecd8"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="300" y="${930 + i * 80}" width="${380 + 60 * Math.sin(i)}" height="20" rx="6" fill="#a89a80"/>`).join("");
  s += `<g transform="translate(560 1300) rotate(-14) scale(${f2(1 + 0.3 * (1 - BZ.out(clamp((k - 4) / 8))))})" opacity="${f2(clamp((k - 4) / 4))}"><rect x="-210" y="-60" width="420" height="120" rx="10" fill="none" stroke="${RED}" stroke-width="10"/><text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${RED}">CALL-UP</text></g></g>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("PAPERWORK READY", k - 2, 1720, LIME); }

// ---------- 4 · um jogo oficial: calendário riscado → relógio correndo ----------
function shGame(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.1 }], 540, 1100);
    let s = night("bgC", "#0a3a6a", "#5aa2d6") + `<rect x="180" y="640" width="720" height="760" rx="20" fill="#f4f4f0" stroke="#3a4258" stroke-width="8"/><rect x="180" y="640" width="720" height="130" rx="20" fill="${CEL}"/><text x="540" y="735" font-family="Barlow Condensed" font-weight="800" font-size="80" text-anchor="middle" fill="#0b1f4a">JUNE 2004</text>`;
    for (let d = 0; d < 30; d++) { const x = 230 + (d % 7) * 95, y = 840 + Math.floor(d / 7) * 110, cross = d < Math.floor(l / 2.5);
      s += `<text x="${x + 30}" y="${y + 40}" font-family="Barlow Condensed" font-weight="700" font-size="44" text-anchor="middle" fill="${d === 28 ? RED : "#3a4258"}">${d + 1}</text>` + (cross && d !== 28 ? `<path d="M${x},${y} l60,60 M${x + 60},${y} l-60,60" stroke="${RED}" stroke-width="7"/>` : "") + (d === 28 && l > 30 ? `<circle cx="${x + 30}" cy="${y + 26}" r="44" fill="none" stroke="${RED}" stroke-width="8"/>` : ""); }
    return c.open + s + c.close + SHADE(700, 0.4) + tag("ONE OFFICIAL GAME", l - 3, 1720, LIME); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.0, s1: 1.15 }], 540, 1100), a = k * 0.5;
  let s = night("bgC2", "#0a3a6a", "#5aa2d6") + `<circle cx="540" cy="1050" r="320" fill="#f4f4f0" stroke="#0b1f4a" stroke-width="20"/>` + Array.from({ length: 12 }, (_, i) => `<line x1="${f2(540 + 270 * Math.sin(i * Math.PI / 6))}" y1="${f2(1050 - 270 * Math.cos(i * Math.PI / 6))}" x2="${f2(540 + 300 * Math.sin(i * Math.PI / 6))}" y2="${f2(1050 - 300 * Math.cos(i * Math.PI / 6))}" stroke="#0b1f4a" stroke-width="10"/>`).join("");
  s += `<line x1="540" y1="1050" x2="${f2(540 + 170 * Math.sin(a * 0.1))}" y2="${f2(1050 - 170 * Math.cos(a * 0.1))}" stroke="#0b1f4a" stroke-width="22" stroke-linecap="round"/><line x1="540" y1="1050" x2="${f2(540 + 250 * Math.sin(a))}" y2="${f2(1050 - 250 * Math.cos(a))}" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("FAST", k - 2, 1720, LIME); }

// ---------- 5 · 29/06/2004, Sub-20 × Paraguai, ~500 pessoas: estádio quase vazio → placar ----------
function shEmpty(l, len, kB) {
  if (l < kB) { const c = camBlock(l, kB, [{ s0: 1.0, s1: 1.18, x0: -40, x1: 40 }], 540, 900), R = rng(370);
    let s = night("bgE", "#1a4a8a", "#6aa2d6") + `<rect y="380" width="1080" height="820" fill="#7a8494"/>` + Array.from({ length: 12 }, (_, i) => `<rect y="${400 + i * 66}" width="1080" height="10" fill="#5a6474"/>`).join("");
    for (let i = 0; i < 26; i++) { const x = R() * 1040 + 20, y = 420 + Math.floor(R() * 12) * 66; const col = R() < 0.6 ? CEL : "#f4f4f0"; s += `<circle cx="${f2(x)}" cy="${f2(y - 10 * Math.abs(Math.sin(l * 0.25 + i)))}" r="13" fill="${col}"/>` + (i % 5 === 0 ? `<path d="M${f2(x)},${f2(y - 10)} l0,-60 l${f2(40 + 14 * Math.sin(l * 0.4 + i))},12 l${f2(-40 - 14 * Math.sin(l * 0.4 + i))},12" stroke="#f4f4f0" stroke-width="4" fill="${CEL}"/>` : ""); }
    s += `<rect y="1200" width="1080" height="720" fill="#2f8a3a"/>` + Array.from({ length: 4 }, (_, i) => `<rect y="${1200 + i * 180}" width="1080" height="90" fill="#3a9a40" fill-opacity="0.6"/>`).join("");
    return c.open + s + c.close + SHADE(700, 0.4) + tag("~500 FANS", l - 3, 1720, LIME); }
  const k = l - kB, c = camBlock(k, len - kB, [{ s0: 1.25, s1: 1.0, x0: 30, x1: -30 }], 540, 1150);
  return c.open + night("bgE2", "#1a4a8a", "#6aa2d6") + led(l, "29·06·2004", "ARG", "PAR", { sc: 0.9, y: 1150, id: "e", minOp: 0.85 + 0.15 * Math.cos(l * 0.3) }).replace(/font-size="290"/, 'font-size="170"') + c.close + SHADE(700, 0.4) + tag("UNDER-20s", k - 2, 1720, LIME); }

// ---------- 6 · entra e marca: corrida de frente → rede, 8–0 (freeze) ----------
function shGoal(l, len, kS, kN) {
  if (l < kS) { const c = camBlock(l, kS, [{ s0: 1.0, s1: 1.06 }], 540, 1250);
    let s = night("bgB", "#1a4a8a", "#6aa2d6") + `<rect y="1450" width="1080" height="470" fill="#2f8a3a"/>` + `<rect x="60" y="1300" width="300" height="80" rx="10" fill="#1c2430"/><text x="210" y="1360" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="${AMB}">SUB ↑</text>`;
    s += whoV("front", { armL: [12, -20], armR: [12, -20], bob: -6 * Math.abs(Math.sin(l * 0.4)), face: { mouth: "smile", brow: 0.5, look: [0, 4] } }, C.kidA, 640, 1890, 1.35);
    return c.open + s + c.close + SHADE(700, 0.4) + tag("OFF THE BENCH", l - 3, 1720, LIME); }
  if (l < kN) { const k = l - kS, c = camBlock(k, kN - kS, [{ s0: 1.0, s1: 1.12 }], 540, 1300);
    return c.open + pitchBg("bgG", "#1a4a8a", "#6aa2d6") + whoV("front", runFront(l * 0.45, { face: { mouth: "shout", brow: 0.8, look: [0, 10] } }), C.kidA, 540, 1890, 1.4) + `<circle cx="${f2(600 + 16 * k)}" cy="${f2(1850 - 34 * k)}" r="30" fill="#fff" stroke="#111" stroke-width="5"/>` + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("17 YEARS OLD", k - 2, 1720, LIME); }
  const g = l - kN, c = camBlock(g, len - kN, [{ s0: 1.12, s1: 1.0 }], 540, 900), bulge = 46 * Math.sin(Math.PI * clamp(g / 12));
  let s = night("bgN", "#1a4a8a", "#6aa2d6") + `<rect x="140" y="560" width="800" height="520" fill="#e8ecf0" fill-opacity="0.12" stroke="#f4f4f0" stroke-width="14"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${180 + i * 64},570 Q${180 + i * 64 + bulge * 0.3},${820 - bulge} ${180 + i * 64},1070" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  for (let j = 0; j < 8; j++) s += `<path d="M150,${600 + j * 62} Q540,${600 + j * 62 - bulge} 930,${600 + j * 62}" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  s += `<circle cx="${f2(540 + 6 * Math.sin(g))}" cy="${f2(820 - bulge * 0.6)}" r="30" fill="#fff" stroke="#111" stroke-width="5"/>` + glow(540, 820, 300, 220, 0.4 * (1 - clamp(g / 20)), "#ffffff", "n");
  s += `<text x="540" y="1380" font-family="Barlow Condensed" font-weight="800" font-size="${f2(220 * (1 + 0.1 * Math.sin(Math.PI * clamp((g - 6) / 8))))}" text-anchor="middle" fill="#f4f4f0" opacity="${f2(clamp((g - 4) / 6))}">8–0</text>`;
  return c.open + s + confetti(g, [CEL, "#f4f4f0"], 371, 70, 1.2) + c.close + SHADE(700, 0.4); }

// ---------- 7 · a Espanha nunca mais teve chance: a camisa vermelha entra no armário e a porta fecha ----------
function shCloset(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.14 }], 540, 1100), u = BZ.io(clamp((l - 6) / Math.max(20, len - 10)));
  let s = night("bgW", "#2a1a10", "#5a3a22") + `<rect x="160" y="420" width="760" height="1320" fill="#1a120c" stroke="#3a2a1a" stroke-width="14"/><line x1="200" y1="560" x2="880" y2="560" stroke="#8a8a8a" stroke-width="12"/>`;
  s += shirt(540, 1020, 0.95, 2 * Math.sin(l * 0.2));
  s += `<g transform="translate(160 420) scale(${f2(Math.max(0.001, u))} 1)"><rect width="760" height="1320" fill="#7a5232" stroke="#3a2a1a" stroke-width="14"/><rect x="60" y="60" width="640" height="560" fill="none" stroke="#5a3a22" stroke-width="10"/><rect x="60" y="700" width="640" height="560" fill="none" stroke="#5a3a22" stroke-width="10"/><circle cx="700" cy="660" r="18" fill="#c8a060"/></g>`;
  return c.open + s + c.close + SHADE(700, 0.4) + tag("NEVER AGAIN", l - 12, 1820, LIME); }

const S = { ac: q(SEG[1][0]) - 2, le: q(SEG[2][0]) - 2, ph: q(SEG[3][0]) - 2, ga: q(SEG[4][0]) - 2, em: q(SEG[5][0]) - 2, go: q(SEG[6][0]) - 2, cl: q(SEG[7][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.ac) { sc = shHook(f, S.ac); tx = textStatic("SPAIN", 99, { size: 130, y: 370, maxW: 900 }) + textStatic("WANTED HIM", 99, { size: 130, y: 370 + 122, maxW: 900 }) + textStatic("WANTED", 0, { size: 130, y: 370 + 122, maxW: 900 }); }
  else if (f < S.le) sc = shAcademy(f - S.ac, S.le - S.ac, q(T.coaches) - S.ac);
  else if (f < S.ph) sc = shLetter(f - S.le, S.ph - S.le, q(T.letter) - S.le);
  else if (f < S.ga) sc = shPhone(f - S.ph, S.ga - S.ph, q(T.folder) - S.ph);
  else if (f < S.em) sc = shGame(f - S.ga, S.em - S.ga, q(T.fast) - S.ga);
  else if (f < S.go) sc = shEmpty(f - S.em, S.go - S.em, q(T.board) - S.em);
  else if (f < S.cl) sc = shGoal(f - S.go, S.cl - S.go, q(T.shot) - S.go, q(T.net) - S.go);
  else if (f < S.end) sc = shCloset(f - S.cl, S.end - S.cl);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }
  if (f < S.end && f >= S.ac) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("SPAIN OR|ARGENTINA?", 1, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.21"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
