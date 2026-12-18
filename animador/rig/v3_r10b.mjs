// Football Mythos · #70 "The Bernabéu rose to applaud the enemy." — PRINCIPAL (~36 s, loop)
// 19/11/2005, Bernabéu, Real Madrid 0–3 Barcelona: Eto'o abre, Ronaldinho faz dois cortando da esquerda, a torcida do Real aplaude de pé.
// Narração não crava o instante da ovação nem o uniforme do Barça. Camisas lisas, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { walkTense, runFront } from "./poses_fm.mjs";

export const TXT0 = ["The Bernabéu rose to applaud the enemy.", "November 2005. The biggest rivalry in football.", "Real Madrid at home. Barcelona, the visitors.", "Eto'o puts Barcelona ahead.", "Then Ronaldinho takes over. He cuts in from the left and curls it in.", "Minutes later, he does it again. Same run. Same corner.", "And the home fans, Real Madrid's own, stand up and applaud him.", "Only Maradona had ever earned that there.", "Would your club's fans ever applaud a rival?"];
export const PLAN = [[0.08, 2.72], [3.27, 6.85], [7.4, 10.46], [11.01, 12.82], [13.97, 18.33], [19.38, 22.86], [23.41, 27.68], [28.73, 30.97], [32.02, 34.28]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).r10b, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).r10b; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.3 * 24);
const T = { fans: 5.0, run: 16.0, fan: 25.6 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[4][0]) - 2, silence: [q(SEG[3][1]) + 4, q(SEG[4][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 20]];
export let DOODLE = 0;
const C = castL1Plain("p70_r10b");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", YEL = "#f7d117", RED = "#e0261c", GAR = "#a3123a", BLU = "#1a3f8f";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 4, 3, 4, 3, 4, 2, 99];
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
const ron = (l, o = {}) => face(C.ron, { mouth: o.mouth ?? "grin", brow: o.brow ?? 0.5, look: o.look ?? [0, 0] }, l, { s: o.s ?? 3.3, hy: o.hy ?? 800, armL: o.armL, armR: o.armR });
// campo visto de cima, gol em cima; caminho do corte da esquerda e chute em curva no ângulo
function pitch(l, u, o = {}) { let s = `<rect width="1080" height="1920" fill="#2f8a3a"/>` + Array.from({ length: 8 }, (_, i) => `<rect y="${i * 240}" width="1080" height="120" fill="#3a9a40" fill-opacity="0.6"/>`).join("");
  s += `<rect x="240" y="300" width="600" height="420" fill="none" stroke="#f4f4f0" stroke-width="8"/><rect x="400" y="300" width="280" height="150" fill="none" stroke="#f4f4f0" stroke-width="8"/><path d="M420,720 A140,140 0 0 0 660,720" fill="none" stroke="#f4f4f0" stroke-width="8"/>`;
  s += `<rect x="440" y="230" width="200" height="70" fill="#e8ecf0" fill-opacity="0.85" stroke="#f4f4f0" stroke-width="6"/>` + Array.from({ length: 6 }, (_, i) => `<line x1="${450 + i * 36}" y1="232" x2="${450 + i * 36}" y2="298" stroke="#9aa4b0" stroke-width="3"/>`).join("");
  const P = (t) => { if (t < 0.65) { const k = t / 0.65; return [lerp(150, 520, BZ.io(k)) , lerp(1500, 860, k) + 80 * Math.sin(k * Math.PI)]; } const k = (t - 0.65) / 0.35, a = [520, 860], c = [760, 560], b = [628, 262]; return [(1 - k) ** 2 * a[0] + 2 * k * (1 - k) * c[0] + k * k * b[0], (1 - k) ** 2 * a[1] + 2 * k * (1 - k) * c[1] + k * k * b[1]]; };
  let trail = ""; for (let t = 0; t <= u; t += 0.02) { const [x, y] = P(t); trail += `${t ? "L" : "M"}${f2(x)},${f2(y)} `; }
  s += `<path d="${trail}" stroke="${LIME}" stroke-width="10" fill="none" stroke-dasharray="22 14" stroke-linecap="round"/>`;
  [[380, 1050], [560, 980], [470, 760], [640, 700]].forEach(([x, y], i) => { const dx = u > 0.2 + i * 0.12 ? -30 : 0; s += `<circle cx="${x + dx}" cy="${y}" r="36" fill="#f4f4f0" stroke="#5d6670" stroke-width="6"/>`; });
  s += `<circle cx="540" cy="280" r="34" fill="#2b2f38"/>`;
  const [rx, ry] = P(Math.min(u, 0.65)); s += `<circle cx="${f2(rx)}" cy="${f2(ry)}" r="42" fill="${GAR}" stroke="${BLU}" stroke-width="10"/><text x="${f2(rx)}" y="${f2(ry + 14)}" font-family="Barlow Condensed" font-weight="800" font-size="40" text-anchor="middle" fill="#f2c200">10</text>`;
  const [bx, by] = P(u); s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="18" fill="#fff" stroke="#111" stroke-width="4"/>`;
  if (u >= 1) s += glow(628, 262, 220, 160, 0.5, "#ffffff", "net" + (o.id ?? ""));
  return s; }
function score(a, b, y = 1460, hl = -1) { return `<g transform="translate(540 ${y})"><rect x="-260" y="-70" width="520" height="120" rx="20" fill="#0b0e14" fill-opacity="0.88" stroke="#3a4258" stroke-width="6"/><text x="-140" y="18" font-family="Barlow Condensed" font-weight="800" font-size="58" text-anchor="middle" fill="#f4f4f0">RMA ${a}</text><text x="0" y="18" font-family="Barlow Condensed" font-weight="800" font-size="58" text-anchor="middle" fill="#8a93a8">–</text><text x="140" y="18" font-family="Barlow Condensed" font-weight="800" font-size="58" text-anchor="middle" fill="${hl >= 0 ? LIME : "#f4f4f0"}">${b} BAR</text></g>`; }

// ---------- 0 · gancho = capa: Ronaldinho sorrindo, arquibancada branca de pé atrás ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  const tail = end ? clamp((l - (len - 18)) / 14) : 0;
  const push = end ? (l < 30 ? 1.45 : 1.07 - 0.07 * BZ.io(clamp((l - (len - 20)) / 19))) : 1.0 + 0.07 * BZ.io(clamp(l / 50));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.11), x1: 4 * Math.sin(l * 0.11) }], 540, end && l < 30 ? 900 : 1100);
  const up = end ? 1 - tail : clamp((l - 18) / 20);
  return c.open + night("bgH", "#0b1440", "#26357a") + `<g opacity="0.55">${stand(l, up, 360, 820)}</g>` + `<rect width="1080" height="1920" fill="#0b1440" fill-opacity="0.35"/>` + glow(540, 900, 560, 560, 0.4, "#ffe6a0", "h") +
    ron(l, { mouth: end ? (tail > 0.5 ? "smile" : "grin") : (l < 10 ? "smile" : "grin"), brow: end ? 0.5 : (l > 30 ? 0.8 : 0.4), look: [end ? 6 * Math.sin(l * 0.1) * (1 - tail) : 0, 0] }).svg + dust(l, 12) + c.close + SHADE(700, 0.4); }

// ---------- 1 · o Clássico: estádio branco à noite → torcedores com cachecóis ----------
function shClasico(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.08, x0: -20, x1: 20 }], 540, 1000);
    let s = night("bgC", "#070b1c", "#14204a") + stand(l, 0, 460, 780) + floodlights(l, 330, 4, 0.9) + `<rect y="1280" width="1080" height="640" fill="#2f8a3a"/>` + Array.from({ length: 4 }, (_, i) => `<rect y="${1280 + i * 160}" width="1080" height="80" fill="#3a9a40" fill-opacity="0.6"/>`).join("") + `<line x1="540" y1="1280" x2="540" y2="1920" stroke="#f4f4f0" stroke-width="8"/>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("EL CLÁSICO", l - 3, 1640, LIME); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.05, s1: 1.12 }], 540, 1100);
  let s = night("bgC2", "#0b1440", "#26357a") + stand(l, 1, 380, 1100, 71);
  for (let i = 0; i < 5; i++) { const x = 120 + i * 210, w = 8 * Math.sin(l * 0.3 + i); s += `<path d="M${x - 90},${1100 + w} q90,${-30 - w} 180,0 l0,60 q-90,${-30 + w} -180,0 z" fill="${i % 2 ? "#f4f4f0" : "#2a3a8a"}" stroke="#0b1440" stroke-width="4"/>`; }
  return c.open + s + c.close + SHADE(700, 0.4) + tag("NOV 2005", k - 2, 1720, LIME); }

// ---------- 2 · Real em casa, Barça visitante: os dois entrando + 0–0 ----------
function shTeams(l, len) { const kV = Math.round(len * 0.5);
  if (l >= kV) { const k = l - kV, c = camBlock(k, len - kV, [{ s0: 1.02, s1: 1.1 }], 540, 1050);
    return c.open + night("bgT2", "#3a0a1e", "#1a3f8f") + `<g opacity="0.35">${stand(l, 0, 300, 800, 79)}</g>` + glow(540, 860, 560, 560, 0.35, "#ffe6a0", "t2") + ron(l, { s: 3.0, hy: 820, mouth: k > 10 ? "grin" : "smile", brow: 0.5, look: [6 * Math.sin(k * 0.12), 0] }).svg + c.close + SHADE(700, 0.4) + score(0, 0, 1500) + tag("THE VISITORS", k - 2, 1720, LIME); }
  const c = camBlock(l, kV, [{ s0: 1.0, s1: 1.08 }], 540, 1250);
  let s = night("bgT", "#0a0f26", "#1c2a5a") + `<g opacity="0.6">${stand(l, 0, 300, 700, 72)}</g>` + floodlights(l, 260, 3, 0.8) + `<rect y="1500" width="1080" height="420" fill="#2f8a3a"/>`;
  s += whoV("front", walkTense(l * 0.12, { face: { mouth: "press", brow: 0.3, look: [10, 0] } }), C.rma, 300, 1880, 1.35) + whoV("front", walkTense(l * 0.12 + 1.5, { face: { mouth: "smile", brow: 0.4, look: [-10, 0] } }), C.ron, 790, 1880, 1.35);
  return c.open + s + c.close + SHADE(700, 0.4) + score(0, 0, 1360) + tag("AT HOME", l - 4, 1720, LIME); }

// ---------- 3 · Eto'o abre: rede estufa, 0–1 ----------
function shEto(l, len) { const c = camBlock(l, len, [{ s0: 1.1, s1: 1.0 }], 540, 900), u = clamp(l / 12), bulge = 40 * Math.sin(Math.PI * clamp((l - 12) / 10));
  let s = night("bgE", "#0b1440", "#26357a") + `<rect x="140" y="560" width="800" height="520" fill="#e8ecf0" fill-opacity="0.12" stroke="#f4f4f0" stroke-width="14"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${180 + i * 64},570 Q${180 + i * 64 + bulge * 0.3},${820 - bulge} ${180 + i * 64},1070" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  for (let j = 0; j < 8; j++) s += `<path d="M150,${600 + j * 62} Q540,${600 + j * 62 - bulge} 930,${600 + j * 62}" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  s += `<circle cx="${f2(lerp(200, 600, u))}" cy="${f2(lerp(1700, 800, u) - bulge * 0.5)}" r="${f2(lerp(60, 26, u))}" fill="#fff" stroke="#111" stroke-width="5"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + score(0, l > 12 ? 1 : 0, 1400, l > 12 ? 1 : -1) + tag("0–1", l - 14, 1720, LIME); }

// ---------- 4 · Ronaldinho assume: corrida de frente → mapa do corte e chute em curva (0–2) ----------
function shRun(l, len, kR, o = {}) { const sameTag = o.same;
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = night("bgR", "#0b1440", "#26357a") + `<g opacity="0.5">${stand(l, 0, 300, 700, 73)}</g>` + `<rect y="1450" width="1080" height="470" fill="#2f8a3a"/>`;
    s += whoV("front", runFront(l * 0.35, { face: { mouth: "grin", brow: 0.6, look: [0, 8] } }), C.ron, 540, 1880, 1.45) + `<circle cx="${f2(600 + 10 * Math.sin(l * 0.7))}" cy="1840" r="30" fill="#fff" stroke="#111" stroke-width="5"/>`;
    return c.open + s + dust(l, 10) + c.close + SHADE(700, 0.4) + tag(sameTag ? "SAME RUN" : "RONALDINHO", l - 3, 1640, LIME); }
  const k = l - kR, D = len - kR - 22, u = clamp(k / D);
  if (u < 1) { const t = BZ.io(u), bx = t < 0.65 ? lerp(150, 520, BZ.io(t / 0.65)) : lerp(520, 628, (t - 0.65) / 0.35), by = t < 0.65 ? lerp(1500, 860, t / 0.65) : lerp(860, 262, (t - 0.65) / 0.35);
    const c = camBlock(k, D, [{ s0: 1.25, s1: 1.4 }], lerp(540, bx, 0.9), lerp(900, by, 0.85));
    return c.open + pitch(l, t, { id: sameTag ? "b" : "a" }) + c.close + SHADE(700, 0.4) + score(0, sameTag ? 2 : 1, 1500); }
  // gol: corte para a rede estufando no ângulo
  const g = k - D, c = camBlock(g, 22, [{ s0: 1.12, s1: 1.0 }], 540, 900), bulge = 46 * Math.sin(Math.PI * clamp(g / 12));
  let s = night("bgG" + (sameTag ? "b" : "a"), "#0b1440", "#26357a") + `<rect x="140" y="560" width="800" height="520" fill="#e8ecf0" fill-opacity="0.12" stroke="#f4f4f0" stroke-width="14"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${180 + i * 64},570 Q${180 + i * 64 + bulge * 0.3},${820 - bulge} ${180 + i * 64},1070" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  for (let j = 0; j < 8; j++) s += `<path d="M150,${600 + j * 62} Q540,${600 + j * 62 - bulge} 930,${600 + j * 62}" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
  s += `<circle cx="${f2(880 - 6 * Math.sin(g))}" cy="${f2(620 + 20 * clamp(g / 10))}" r="28" fill="#fff" stroke="#111" stroke-width="5"/>` + glow(860, 640, 260, 200, 0.4 * (1 - clamp(g / 22)), "#ffffff", "g" + (sameTag ? "b" : "a"));
  return c.open + s + confetti(g, ["#f2c200", GAR, BLU], 78, 50, 1.2) + c.close + SHADE(700, 0.4) + score(0, sameTag ? 3 : 2, 1400, 1) + tag(sameTag ? "SAME CORNER" : "CURLED IN", g - 2, 1720, LIME); }

// ---------- 6 · a torcida do Real se levanta e aplaude → dois torcedores de branco batendo palmas ----------
function shOvation(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.14, x0: -20, x1: 20 }], 540, 900), up = clamp((l - 4) / 30);
    return c.open + night("bgO", "#0b1440", "#26357a") + stand(l, up, 300, 1300, 74) + floodlights(l, 200, 4, 0.7) + c.close + SHADE(700, 0.4) + tag("STANDING OVATION", l - 6, 1720, LIME); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.02, s1: 1.1 }], 540, 1150), cl = Math.sin(l * 0.9);
  let s = night("bgO2", "#0b1440", "#26357a") + `<g opacity="0.5">${stand(l, 1, 300, 900, 75)}</g>`;
  s += whoV("front", { armL: [60 + 12 * cl, 120], armR: [60 - 12 * cl, 120], handL: "open", handR: "open", face: { mouth: "smile", brow: 0.6, look: [10, -6] } }, C.fan1, 300, 2050, 1.5);
  s += whoV("front", { armL: [60 - 12 * cl, 120], armR: [60 + 12 * cl, 120], handL: "open", handR: "open", face: { mouth: "grin", brow: 0.7, look: [-10, -6] } }, C.fan2, 790, 2050, 1.5);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("REAL'S OWN FANS", k - 2, 1720, LIME); }

// ---------- 7 · só o Maradona antes: Ronaldinho de braços abertos ----------
function shOpen(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08 }], 540, 1100), u = BZ.out(clamp(l / 12));
  return c.open + night("bgM", "#0b1440", "#26357a") + `<g opacity="0.5">${stand(l, 1, 360, 820, 76)}</g>` + glow(540, 900, 600, 600, 0.45, "#ffe6a0", "m") + ron(l, { s: 2.6, hy: 860, armL: [lerp(6, 120, u), -10], armR: [lerp(6, 120, u), -10], mouth: "grin", brow: 0.7 }).svg + confetti(l, ["#f4f4f0", "#ffe6a0"], 77, 40, 0.6) + c.close + SHADE(700, 0.4) + tag("ONLY MARADONA BEFORE", l - 6, 1720, LIME); }

const S = { cl: q(SEG[1][0]) - 2, tm: q(SEG[2][0]) - 2, eto: q(SEG[3][0]) - 2, run: q(SEG[4][0]) - 2, run2: q(SEG[5][0]) - 2, ov: q(SEG[6][0]) - 2, op: q(SEG[7][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.cl) { sc = shHook(f, S.cl); tx = textStatic("80,000 RIVALS", 99, { size: 120, y: 370, maxW: 900 }) + textStatic("APPLAUDED HIM", 99, { size: 120, y: 370 + 114, maxW: 900 }) + textStatic("APPLAUDED", 0, { size: 120, y: 370 + 114, maxW: 900 }); }
  else if (f < S.tm) sc = shClasico(f - S.cl, S.tm - S.cl, q(T.fans) - S.cl);
  else if (f < S.eto) sc = shTeams(f - S.tm, S.eto - S.tm);
  else if (f < S.run) sc = shEto(f - S.eto, S.run - S.eto);
  else if (f < S.run2) sc = shRun(f - S.run, S.run2 - S.run, q(T.run) - S.run);
  else if (f < S.ov) sc = shRun(f - S.run2, S.ov - S.run2, 22, { same: true });
  else if (f < S.op) sc = shOvation(f - S.ov, S.op - S.ov, q(T.fan) - S.ov);
  else if (f < S.end) sc = shOpen(f - S.op, S.end - S.op);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.cl) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("WOULD YOUR|FANS DO THIS?", 1, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.08"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
