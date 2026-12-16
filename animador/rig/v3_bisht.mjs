// Football Mythos · #115 "Messi lifted the World Cup in a robe. Why?" — PRINCIPAL (~38,9 s, loop)
// Final de 18/12/2022 (Lusail): o emir do Catar, Sheikh Tamim, põe o bisht em Messi antes de erguer a taça; o que é o bisht;
// a crítica na TV britânica (paráfrase, sem aspas e sem rosto real); a resposta dos organizadores (paráfrase: "AN HONOUR" sem aspas);
// a oferta de US$ 1 milhão de um advogado de Omã (sem desfecho, sem "leilão"). Sem escudo nem patrocinador: listras lisas com o 10; taça genérica.
// v1 (16/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, trophy, confetti, crowd, floodlights } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Messi lifted the World Cup in a robe. Why?", "Qatar, 2022. Argentina have just won the final.", "Messi walks up for the trophy. Qatar's Emir, Sheikh Tamim, stops him… and drapes a robe over his shoulders.",
  "It's a bisht. A traditional Arab cloak worn by royalty, grooms and graduates. Gifting one is a mark of honour.", "Then he lifts the trophy. In the robe.",
  "Not everyone loved it. Critics on British TV said it was a shame his Argentina shirt got covered.", "Qatar's organisers answered: it was a celebration of Messi. An honour, not a cover-up.",
  "Days later, an Omani lawyer offered one million dollars for that robe.", "Honour… or hiding the shirt?"];
export const PLAN = [[0.08, 3.23], [3.49, 6.72], [6.98, 12.85], [13.11, 19.25], [19.51, 21.49], [22.2, 27.74], [28.0, 32.26], [32.52, 36.49], [37.05, 38.23]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).bisht, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).bisht; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 16/12)
const T_WHY = 2.61, T_ARG = 4.97, T_STOPS = 8.37, T_DRAPES = 9.28, T_ROBE2 = 11.01, T_ARAB = 14.51, T_ROY = 15.79, T_GROOM = 16.37, T_GRAD = 17.08, T_GIFT = 17.55,
  T_INROBE = 20.85, T_SAID = 25.07, T_SHIRT = 26.86, T_HON = 30.0, T_MILL = 34.6, T_HIDE = 37.56;
export const FRZ = 16;
const kFRZ = q(SEG[4][1]) + 2;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: kFRZ, silence: [q(SEG[4][1]) + 2, q(SEG[5][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[kFRZ, kFRZ + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p115_bisht");
const lerp = (a, b, u) => a + (b - a) * u;
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);
const GOLD = "#e0b24a", GOLD2 = "#fff0b8", GOLDD = "#8a6420";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(11500 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

const HL = [99, 4, 9, 3, 99, 13, 10, 7, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: i === 2 || i === 3 || i === 5 ? 64 : 74, x: 130, y: 330, maxW: 830, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="160" width="1080" height="520" fill="url(#bandT)"/>`;
const tag = (t, l, y = 1640, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * 34;
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${-w / 2}" y="-58" width="${w}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="62" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// rosto de perto (k = S/3.6): boca em (cx, hy + 210k), olhos em (cx ± 82k, hy + 80k)
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, k = S / 3.6;
  return { svg: whoV("front", { armL: o.armL ?? [6, -100], armR: o.armR ?? [6, -100], handL: o.handL, handR: o.handR, headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }),
    mouth: [cx, hy + 210 * k], eyeL: [cx - 82 * k, hy + 80 * k], eyeR: [cx + 82 * k, hy + 80 * k], top: hy - 230 * k, k, cx, hy }; }

// o bisht: manto preto translúcido aberto na frente, borda dourada bordada; u = quanto já assentou nos ombros (0 = ainda nas mãos do emir, acima)
function bisht(F, u = 1, o = {}) { const k = F.k, cx = F.cx, y0 = F.hy + 400 * k - (1 - u) * 520 * k, col = o.col ?? "#08080a", op = o.op ?? 0.84, w = o.w ?? 1;
  const P = (x, y) => `${f2(cx + x * k * w)},${f2(y0 + y * k)}`;
  const swing = 10 * Math.sin(FR * 0.11) * k;
  let s = "";
  for (const sg of [-1, 1]) {
    const d = `M${P(sg * 110, -20)} Q${P(sg * 260, -40)} ${P(sg * 420, 90)} L${f2(cx + sg * (500 * k * w) + swing)},${f2(y0 + 1700 * k)} L${f2(cx + sg * 175 * k * w + swing * 0.5)},${f2(y0 + 1700 * k)} Q${P(sg * 150, 600)} ${P(sg * 95, 60)} Z`;
    s += `<path d="${d}" fill="${col}" fill-opacity="${f2(op)}"/>`;
    s += `<path d="M${P(sg * 420, 90)} Q${P(sg * 380, 400)} ${f2(cx + sg * 470 * k * w + swing)},${f2(y0 + 1700 * k)}" stroke="#3a3a46" stroke-width="${f2(10 * k)}" fill="none" stroke-opacity="0.6"/>`;
    // borda dourada pela frente e pela gola
    const edge = `M${P(sg * 110, -20)} Q${P(sg * 80, 40)} ${P(sg * 95, 60)} Q${P(sg * 150, 600)} ${f2(cx + sg * 175 * k * w + swing * 0.5)},${f2(y0 + 1700 * k)}`;
    s += `<path d="${edge}" stroke="${GOLDD}" stroke-width="${f2(44 * k)}" fill="none"/><path d="${edge}" stroke="${GOLD}" stroke-width="${f2(32 * k)}" fill="none"/><path d="${edge}" stroke="${GOLD2}" stroke-width="${f2(6 * k)}" fill="none" stroke-dasharray="${f2(10 * k)} ${f2(16 * k)}"/>`;
  }
  // brilho que corre pela borda
  if (o.gleam != null) { const g = o.gleam; s += `<circle cx="${f2(cx - 110 * k * w - 40 * k * g)}" cy="${f2(y0 + (-20 + 700 * g) * k)}" r="${f2(36 * k)}" fill="#fff8e0" fill-opacity="${f2(0.75 * Math.sin(Math.PI * clamp(g)))}"/>`; }
  return s; }
// ghutra branca com agal preto (o emir); kumma bordado (o advogado)
function ghutra(F) { const k = F.k, cx = F.cx, hy = F.hy;
  return `<path d="M${f2(cx - 250 * k)},${f2(hy + 440 * k)} L${f2(cx - 240 * k)},${f2(hy - 120 * k)} Q${f2(cx)},${f2(hy - 330 * k)} ${f2(cx + 240 * k)},${f2(hy - 120 * k)} L${f2(cx + 250 * k)},${f2(hy + 440 * k)} L${f2(cx + 150 * k)},${f2(hy + 300 * k)} L${f2(cx + 168 * k)},${f2(hy - 60 * k)} Q${f2(cx)},${f2(hy - 175 * k)} ${f2(cx - 168 * k)},${f2(hy - 60 * k)} L${f2(cx - 150 * k)},${f2(hy + 300 * k)} Z" fill="#f6f6f2" stroke="#b8bcc4" stroke-width="${f2(7 * k)}"/>` +
    `<path d="M${f2(cx - 168 * k)},${f2(hy - 60 * k)} Q${f2(cx)},${f2(hy - 175 * k)} ${f2(cx + 168 * k)},${f2(hy - 60 * k)}" stroke="#d8dbe0" stroke-width="${f2(14 * k)}" fill="none"/>` +
    [0, 1].map((i) => `<ellipse cx="${cx}" cy="${f2(hy - 190 * k + i * 26 * k)}" rx="${f2(200 * k)}" ry="${f2(40 * k)}" fill="none" stroke="#111216" stroke-width="${f2(16 * k)}"/>`).join(""); }
function kumma(F) { const k = F.k, cx = F.cx, hy = F.hy, y = hy - 170 * k;
  return `<path d="M${f2(cx - 175 * k)},${f2(y + 70 * k)} L${f2(cx - 170 * k)},${f2(y - 60 * k)} Q${f2(cx)},${f2(y - 110 * k)} ${f2(cx + 170 * k)},${f2(y - 60 * k)} L${f2(cx + 175 * k)},${f2(y + 70 * k)} Q${f2(cx)},${f2(y + 40 * k)} ${f2(cx - 175 * k)},${f2(y + 70 * k)} Z" fill="#f2ecd8" stroke="#8a7a5a" stroke-width="${f2(6 * k)}"/>` +
    Array.from({ length: 7 }, (_, i) => `<circle cx="${f2(cx + (i - 3) * 46 * k)}" cy="${f2(y + 4 * k)}" r="${f2(12 * k)}" fill="none" stroke="#2a6a8a" stroke-width="${f2(5 * k)}"/>`).join("") +
    Array.from({ length: 7 }, (_, i) => `<path d="M${f2(cx + (i - 3) * 46 * k)},${f2(y - 40 * k)} l${f2(12 * k)},${f2(18 * k)} l${f2(-12 * k)},${f2(18 * k)} l${f2(-12 * k)},${f2(-18 * k)} Z" fill="#b8402a"/>`).join(""); }
const gold = (cx, cy, s) => trophy(cx, cy, s, "#f2c94c", "#fff6c8", "#9a7420");
const night = (id = "nb", c1 = "#1e2a52", c2 = "#05060e") => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const ARGC = ["#75aadb", "#f6f6f3", "#75aadb", "#f2c94c"];
const flashes = (l, n = 10, seed = 3) => { let s = ""; for (let i = 0; i < n; i++) { const R = rng(seed * 100 + i), per = 18 + Math.floor(R() * 20), ph = Math.floor(R() * per), t = (l + ph) % per;
  if (t < 6) s += `<circle cx="${f2(R() * 1080)}" cy="${f2(500 + R() * 900)}" r="${f2(16 + 40 * (1 - t / 6))}" fill="#fff6e0" fill-opacity="${f2(0.7 * (1 - t / 6))}"/>`; } return s; };
const glow = (cx, cy, rx, ry, op = 0.5, col = "#ffd98a") => `<radialGradient id="gl${cx}_${cy}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${cx}_${cy})"/>`;

// Messi erguendo a taça com o bisht (gancho, a subida e o fim em loop). up: 0 = taça no peito, 1 = acima da cabeça
function liftScene(l, up, o = {}) { const S = o.s ?? 3.0, hy = (o.hy ?? 980) + 6 * Math.sin(l * 0.2);
  const armA = lerp(70, 182, up), el = lerp(60, 14, up), F = face(C.messi, { mouth: o.mouth ?? "grin", eyes: o.eyes, brow: 0.8, look: [0, lerp(0, -10, up)] }, l, { s: S, hy, cx: o.cx ?? 540, armL: [armA, el], armR: [armA, el], handL: "fist", handR: "fist" });
  let s = night("nbL", "#2a2f5a", "#06070f") + crowd(-20, 520, 1120, 640, ARGC, 115, l, 0.9, 10, 30) + `<rect y="1160" width="1080" height="760" fill="#0a0c16" fill-opacity="0.55"/>` + glow(540, 760, 520, 360, 0.55) + flashes(l);
  s += F.svg + bisht(F, 1, { gleam: o.gleam });
  const tx = F.cx, ty = lerp(hy + 520 * F.k, hy - 440 * F.k, BZ.io(up)), ts = o.ts ?? 1.7; s += glow(tx, ty - 90 * F.k, 260 * F.k, 260 * F.k, 0.6) + gold(tx, ty, ts * F.k);
  s += confetti(l, ["#75aadb", "#f6f6f3", "#f2c94c"], 115, 80, 1);
  return s; }

// ---------- 0 · gancho = capa: rosto do Messi com o bisht e a taça (0 s) → taça sobe (0,5 s) → brilho na borda (1 s) → olha a taça (1,5 s) → corte (2 s) no bordado com "?" ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 48) { const k = l - 48, c = camBlock(k, len - 48, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
    const F = face(C.messi, { mouth: "smile", brow: 0.4, look: [-8, 6] }, l, { s: 5.6, hy: 520, cx: 700 });
    let s = night("nbH2", "#2a2410", "#060503") + glow(540, 1200, 600, 500, 0.35) + F.svg + bisht(F, 1, { gleam: clamp(k / 30) });
    const pq = BZ.out(clamp((k - 4) / 8)); s += `<text x="300" y="1500" font-family="Barlow Condensed" font-weight="800" font-size="${f2(360 * (0.8 + 0.2 * pq))}" text-anchor="middle" fill="${GOLD}" fill-opacity="${f2(pq)}" transform="rotate(${f2(-8 + 4 * Math.sin(k * 0.2))} 300 1400)">?</text>`;
    return c.open + s + dust(l, 14) + c.close + SHADE(700, 0.45); }
  const push = end ? 1.08 - 0.06 * clamp(l / len) : 1.02 + 0.03 * clamp(l / 24) + 0.05 * BZ.io(clamp((l - 24) / 10));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 6 * Math.sin(l * 0.15), x1: 6 * Math.sin(l * 0.15) }], 540, 1200);
  const up = end ? 1 : 0.86 + 0.14 * BZ.out(clamp((l - 12) / 12)), lookUp = !end && l >= 36;
  return c.open + liftScene(l, up, { s: 3.2, hy: 1150, ts: 1.35, mouth: "grin", eyes: lookUp ? "happy" : undefined, gleam: end ? null : clamp((l - 24) / 12) }) + c.close + SHADE(700, 0.45); }

// ---------- 1 · Lusail, a final ganha: estádio de celeste e branco, fogos → Messi de costas comemorando com o 10 ----------
function fireworks(l, seed = 5) { let s = ""; for (let i = 0; i < 5; i++) { const R = rng(seed * 50 + i), per = 26 + Math.floor(R() * 12), t = (l + Math.floor(R() * per)) % per, cx = 120 + R() * 840, cy = 160 + R() * 300, r = 30 + t * 9, op = Math.max(0, 1 - t / per);
  for (let j = 0; j < 12; j++) { const a = (j / 12) * 6.283; s += `<circle cx="${f2(cx + Math.cos(a) * r)}" cy="${f2(cy + Math.sin(a) * r + t * 1.5)}" r="7" fill="${["#75aadb", "#f6f6f3", "#f2c94c"][(i + j) % 3]}" fill-opacity="${f2(op)}"/>`; } } return s; }
function shFinal(l, len, kA) {
  if (l < kA) { const c = camBlock(l, kA, [{ s0: 1.0, s1: 1.07 }], 540, 900);
    let s = night("nbF", "#1a2550", "#04050c") + fireworks(l) + `<rect y="460" width="1080" height="720" fill="#101522"/>` + crowd(-20, 480, 1120, 700, ARGC, 22, l, 1.0, 10, 28) + floodlights(l, 360, 4, 0.9) + `<rect y="1180" width="1080" height="740" fill="#2f7a33"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${1180 + i * 124}" width="1080" height="62" fill="#3a8a3c" fill-opacity="0.5"/>`).join("");
    s += `<path d="M0,1420 Q540,1360 1080,1420" stroke="#f4f4f0" stroke-width="8" fill="none" stroke-opacity="0.6"/>`;
    return c.open + s + c.close + SHADE(700, 0.45) + tag("LUSAIL · 18 DEC 2022", l - 4); }
  const k = l - kA, c = camBlock(k, len - kA, [{ s0: 1.04, s1: 1.12 }], 540, 1100), j = Math.abs(Math.sin(k * 0.32));
  let s = night("nbF2", "#26305e", "#05060e") + fireworks(l, 9) + crowd(-20, 560, 1120, 760, ARGC, 31, l, 1.4, 11, 30) + `<rect y="1320" width="1080" height="600" fill="#2f7a33"/>` + flashes(l, 8, 5);
  s += whoV("back", { armL: [160, 10], armR: [150, 20], handL: "fist", handR: "fist" }, C.messi, 540, 3400 - 70 * j, 2.4);
  s += confetti(l, ["#75aadb", "#f6f6f3", "#f2c94c"], 31, 70, 1.2);
  return c.open + s + c.close + SHADE(700, 0.45) + tag("ARGENTINA WIN", k + 2, 1640, "#b8f135"); }

// ---------- 2 · Messi sobe para a taça → o emir o para → o manto desce → assenta nos ombros ----------
function stage(l) { return night("nbS", "#5a2a8a", "#0e0620") + crowd(-20, 420, 1120, 600, ARGC, 44, l, 0.6, 9, 26) + `<rect y="1020" width="1080" height="900" fill="#24104a"/>` + `<rect y="1240" width="1080" height="40" fill="${GOLD}" fill-opacity="0.85"/><rect y="1280" width="1080" height="640" fill="#4a1a5a"/>` + glow(540, 900, 600, 400, 0.4); }
function shDrape(l, len, ks) { const [kStop, kDrape, kRobe] = ks;
  if (l < kStop) { // caminhada de lado para a direita, a taça brilhando no pedestal
    const c = camBlock(l, kStop, [{ s0: 1.0, s1: 1.06, x0: -30, x1: 20 }], 540, 1300), u = l / kStop, ph = l * 0.42;
    let s = stage(l) + `<rect x="800" y="1040" width="160" height="200" fill="#1c1f27" stroke="#0b0d14" stroke-width="8"/>` + glow(880, 940, 240, 200, 0.7) + gold(880, 1040, 1.1);
    const F = face(C.messi, { mouth: "smile", brow: 0.5, look: [10, -4] }, l, { s: 2.5, hy: 1060 - 14 * Math.abs(Math.sin(ph)), cx: lerp(330, 520, BZ.io(u)), rot: 5, armL: [20 + 14 * Math.sin(ph), 10], armR: [20 - 14 * Math.sin(ph), 10] }); s += F.svg;
    return c.open + s + c.close + SHADE(780, 0.45); }
  if (l < kDrape) { // o emir de frente, a mão levantada: "espera"
    const k = l - kStop, c = camBlock(k, kDrape - kStop, [{ s0: 1.12, s1: 1.04 }], 540, 1100);
    const F = face(C.emir, { mouth: "smile", brow: 0.5, look: [-6, 0] }, l, { s: 3.4, hy: 900, armR: [lerp(10, 110, BZ.out(clamp(k / 7))), -40], handR: "open" });
    return c.open + stage(l) + F.svg + bisht(F, 1, { col: "#2a1a0e", op: 0.9 }) + ghutra(F) + c.close + SHADE(780, 0.45) + tag("THE EMIR OF QATAR", k + 2); }
  if (l < kRobe) { // plano a dois: o emir atrás, o manto descendo sobre o Messi
    const k = l - kDrape, c = camBlock(k, kRobe - kDrape, [{ s0: 1.0, s1: 1.06 }], 540, 1150), u = BZ.io(clamp(k / (kRobe - kDrape - 4)));
    const E = face(C.emir, { mouth: "smile", brow: 0.4 }, l, { s: 2.4, hy: 820, cx: 730, armL: [110, 40], armR: [110, 40], handL: "open", handR: "open" });
    const M = face(C.messi, { mouth: k < 14 ? "o" : "smile", brow: 0.7, look: [6, -6] }, l, { s: 2.6, hy: 1000, cx: 420 });
    return c.open + stage(l) + E.svg + bisht(E, 1, { col: "#2a1a0e", op: 0.9 }) + ghutra(E) + bisht(M, u) + M.svg + `<g opacity="${f2(clamp((u - 0.8) / 0.2))}">` + bisht(M, u) + `</g>` + c.close + SHADE(780, 0.45); }
  const k = l - kRobe, c = camBlock(k, len - kRobe, [{ s0: 1.05, s1: 1.14 }], 540, 1150); // o manto assentado, brilho correndo na borda
  const F = face(C.messi, { mouth: "smile", brow: 0.3 + 0.3 * Math.sin(k * 0.15), look: [-4, 8] }, l, { s: 3.4, hy: 880 });
  return c.open + stage(l) + F.svg + bisht(F, 1, { gleam: clamp(k / 30) }) + c.close + SHADE(780, 0.45) + tag("OVER HIS SHIRT", k + 6, 1640, GOLD); }

// ---------- 3 · o que é o bisht: o tecido de perto → realeza · noivos · formandos → presente de honra ----------
function icon(kind, cx, cy, s, l) { const T = `translate(${f2(cx)} ${f2(cy)}) scale(${f2(s)})`;
  if (kind === "crown") return `<g transform="${T}"><path d="M-130,60 L-150,-70 L-70,0 L0,-110 L70,0 L150,-70 L130,60 Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="10" stroke-linejoin="round"/><rect x="-136" y="60" width="272" height="44" rx="8" fill="${GOLDD}"/>${[-80, 0, 80].map((x) => `<circle cx="${x}" cy="30" r="16" fill="#c8102e"/>`).join("")}</g>`;
  if (kind === "ring") return `<g transform="${T}"><circle cy="30" r="110" fill="none" stroke="${GOLD}" stroke-width="30"/><path d="M-50,-90 L0,-150 L50,-90 L0,-60 Z" fill="#cfe8ff" stroke="#fff" stroke-width="6"/></g>`;
  if (kind === "cap") return `<g transform="${T}"><path d="M-170,-20 L0,-100 L170,-20 L0,60 Z" fill="#16181e" stroke="#3a3e4a" stroke-width="8"/><path d="M-100,20 L-100,90 Q0,140 100,90 L100,20 L0,60 Z" fill="#22252e"/><path d="M150,-10 L150,${f2(90 + 8 * Math.sin(l * 0.3))}" stroke="${GOLD}" stroke-width="10"/><circle cx="150" cy="${f2(96 + 8 * Math.sin(l * 0.3))}" r="16" fill="${GOLD}"/></g>`;
  return ""; }
function fabric(l, k) { let s = `<rect width="1080" height="1920" fill="#0c0c10"/>`;
  for (let i = 0; i < 40; i++) s += `<path d="M${-40 + i * 30},0 Q${f2(-20 + i * 30 + 30 * Math.sin(l * 0.05 + i))},960 ${-40 + i * 30},1920" stroke="${i % 2 ? "#1a1a22" : "#24242e"}" stroke-width="18" fill="none"/>`;
  s += `<path d="M680,-40 Q600,900 720,1960" stroke="${GOLDD}" stroke-width="190" fill="none"/><path d="M680,-40 Q600,900 720,1960" stroke="${GOLD}" stroke-width="160" fill="none"/>`;
  for (let i = 0; i < 26; i++) { const y = -40 + i * 80, x = 680 - 80 * Math.sin((Math.PI * (y + 40)) / 2000) + 40 * (y / 2000); s += `<path d="M${f2(x - 50)},${y} l50,40 l50,-40 l-50,-40 Z" fill="none" stroke="${GOLD2}" stroke-width="7"/><circle cx="${f2(x)}" cy="${y}" r="10" fill="${GOLDD}"/>`; }
  const g = (k * 18) % 2400 - 200; s += `<ellipse cx="660" cy="${g}" rx="120" ry="260" fill="#fff8e0" fill-opacity="0.35"/>`;
  return s; }
function shBisht(l, len, ks) { const [kR, kG, kC, kGift] = ks;
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.25, s1: 1.05 }], 640, 1000); return c.open + fabric(l, l) + c.close + SHADE(700, 0.45) + tag("BISHT", l - 2, 1640, GOLD); }
  if (l < kGift) { const which = l < kG ? 0 : l < kC ? 1 : 2, k0 = [kR, kG, kC][which], k = l - k0, c = camBlock(k, 30, [{ s0: 1.1, s1: 1.0 }], 540, 1000);
    let s = night("nbB", ["#3a2a10", "#3a1a2a", "#14223a"][which], "#06050a") + glow(540, 1000, 520, 520, 0.35);
    const pop = BZ.out(clamp(k / 6)), sc = 2.4 * (0.6 + 0.4 * pop) * (1 + 0.08 * Math.max(0, 1 - Math.abs(k - 6) / 4));
    s += icon(["crown", "ring", "cap"][which], 540, 1020, sc, l);
    for (let i = 0; i < which; i++) s += icon(["crown", "ring", "cap"][i], 220 + i * 640, 1420, 0.9, l);
    return c.open + s + dust(l, 12) + c.close + SHADE(700, 0.45) + tag(["ROYALTY", "GROOMS", "GRADUATES"][which], k, 1640, GOLD); }
  const k = l - kGift, c = camBlock(k, len - kGift, [{ s0: 1.0, s1: 1.08 }], 540, 1100); // mãos oferecendo o bisht dobrado
  const u = BZ.out(clamp(k / 10)), y = lerp(1500, 1180, u);
  let s = night("nbG", "#3a2a10", "#06050a") + glow(540, 1100, 560, 460, 0.45);
  s += `<g transform="translate(540 ${f2(y)})"><rect x="-260" y="-90" width="520" height="180" rx="30" fill="#0e0e12" stroke="${GOLD}" stroke-width="24"/><path d="M-260,-20 L260,-20" stroke="${GOLD}" stroke-width="14"/><rect x="-260" y="-90" width="520" height="180" rx="30" fill="none" stroke="${GOLD2}" stroke-width="4" stroke-dasharray="10 16"/>` +
    `<path d="M-420,170 Q-320,60 -230,90 L-200,140 Q-300,200 -420,230 Z" fill="#c99a72" stroke="#6a4a32" stroke-width="8"/><path d="M420,170 Q320,60 230,90 L200,140 Q300,200 420,230 Z" fill="#c99a72" stroke="#6a4a32" stroke-width="8"/></g>`;
  return c.open + s + dust(l, 18) + c.close + SHADE(700, 0.45) + tag("A MARK OF HONOUR", k - 4, 1640, GOLD); }

// ---------- 4 · a taça sobe com o manto → corte mais fechado em "in the robe" → congela no alto (silêncio) ----------
function shLift(l, len, kIn, kF) { const frz = l >= kF && l < kF + FRZ, lf = frz ? kF : l >= kF + FRZ ? l - FRZ : l;
  const c = cam2(lf, len - FRZ, kIn, { s0: 1.0, s1: 1.05, x0: 0, x1: 0 }, { s0: 1.28, s1: 1.36, x0: 0, x1: 0 }, 540, 980);
  const up = BZ.out(clamp(lf / 14));
  return c.open + liftScene(lf, up, { s: 2.8, hy: 1020, gleam: clamp((lf - kIn) / 20) }) + c.close + (frz ? `<rect width="1080" height="1920" fill="#ffc84a" fill-opacity="${f2(0.12 * (1 - (l - kF) / FRZ))}"/>` : "") + SHADE(780, 0.45) + (l >= kIn ? tag("IN THE ROBE", l - kIn, 1640, GOLD) : ""); }

// ---------- 5 · estúdio de TV (apresentador genérico) → a camisa coberta: listras sumindo sob o preto ----------
function studio(l) { let s = `<rect width="1080" height="1920" fill="#0b1630"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${i * 130 - 20}" y="0" width="70" height="1920" fill="#14244a" opacity="0.6"/>`).join("");
  const ins = `<clipPath id="insC"><rect x="110" y="560" width="860" height="500"/></clipPath><g clip-path="url(#insC)"><g transform="translate(110 400) scale(0.8) translate(0 0)">` + liftScene(l, 1, { s: 1.9, hy: 400, cx: 300, gleam: (l % 30) / 30 }) + `</g></g><rect x="110" y="560" width="860" height="500" fill="none" stroke="#3a6ad0" stroke-width="10"/>`;
  return s + ins + `<rect x="0" y="1380" width="1080" height="540" fill="#1a2a52"/><rect x="0" y="1380" width="1080" height="20" fill="#5a8ae0"/>`; }
function shTV(l, len, kS) {
  if (l < kS) { const c = cam2(l, kS, 30, { s0: 1.0, s1: 1.05, x0: 0, x1: -20 }, { s0: 1.22, s1: 1.3, x0: 0, x1: 0 }, 540, 1000);
    const F = face(C.tv, { mouth: (l % 10) < 5 ? "o" : "press", brow: -0.5 + 0.3 * Math.sin(l * 0.2), look: [4, 0] }, l, { s: 2.2, hy: 1080, rot: 4 * Math.sin(l * 0.13), armL: [40 + 30 * Math.abs(Math.sin(l * 0.14)), 70], armR: [30, 80], handL: "open" });
    return c.open + studio(l) + F.svg + `<rect x="0" y="1460" width="1080" height="460" fill="#24365e"/><rect x="0" y="1460" width="1080" height="14" fill="#7aa0f0"/>` + c.close + SHADE(700, 0.45) + tag("BRITISH TV", l - 2, 1700); }
  const k = l - kS, c = camBlock(k, len - kS, [{ s0: 1.0, s1: 1.1 }], 540, 1200), u = BZ.io(clamp((k - 6) / 24)); // o peito do Messi: o manto fecha sobre as listras
  const F = face(C.messi, { mouth: "smile", brow: 0.3 }, l, { s: 4.6, hy: -300 });
  let s = night("nbT", "#26305e", "#05060e") + F.svg + bisht(F, 1, { w: lerp(1, 0.35, u) });
  return c.open + s + c.close + SHADE(700, 0.45) + tag("SHIRT COVERED", k - 2, 1640, "#ff6a5a"); }

// ---------- 6 · o organizador no púlpito → o Messi sorrindo de manto (a honra) ----------
function shOrg(l, len, kH) {
  if (l < kH) { const c = cam2(l, kH, 28, { s0: 1.0, s1: 1.06 }, { s0: 1.24, s1: 1.32, x0: 0, x1: 0 }, 540, 1050);
    const F = face(C.org, { mouth: (l % 12) < 6 ? "smile" : "o", brow: 0.4 + 0.3 * Math.sin(l * 0.17), look: [3 * Math.sin(l * 0.1), 0] }, l, { s: 2.5, hy: 900, rot: 4 * Math.sin(l * 0.11), armR: [50 + 40 * Math.abs(Math.sin(l * 0.12)), 60], handR: "open" });
    let s = night("nbO", "#3a1a2a", "#08050a") + `<rect x="0" y="520" width="1080" height="16" fill="${GOLD}" fill-opacity="0.5"/>` + F.svg;
    s += `<path d="M280,1380 L800,1380 L740,1920 L340,1920 Z" fill="#3a2a22" stroke="#1a120c" stroke-width="10"/><rect x="270" y="1350" width="540" height="40" fill="#5a4030"/>` + [470, 540, 610].map((x, i) => `<path d="M${x},1350 L${540 + (i - 1) * 30},1250" stroke="#1a1a1e" stroke-width="10"/><ellipse cx="${540 + (i - 1) * 30}" cy="1240" rx="22" ry="30" fill="#2a2a30"/>`).join("");
    return c.open + s + flashes(l, 8, 7) + c.close + SHADE(700, 0.45) + tag("THE ORGANISERS", l - 2, 1700); }
  const k = l - kH, c = camBlock(k, len - kH, [{ s0: 1.02, s1: 1.1 }], 540, 1100);
  const F = face(C.messi, { mouth: "grin", eyes: k % 60 < 30 ? "happy" : undefined, brow: 0.8 }, l, { s: 3.6, hy: 860 });
  return c.open + night("nbO2", "#3a2a10", "#06050a") + glow(540, 1000, 600, 500, 0.45) + F.svg + bisht(F, 1, { gleam: clamp(k / 26) }) + confetti(l, ["#f2c94c", "#f6f6f3"], 66, 40, 0.8) + c.close + SHADE(700, 0.45) + tag("AN HONOUR", k, 1640, GOLD); }

// ---------- 7 · o advogado de Omã com o cheque → contador sobe até US$ 1.000.000 ----------
function shOffer(l, len, kM) { const cnt = Math.round(1000000 * BZ.out(clamp((l - kM + 10) / 16)));
  const money = "$" + cnt.toLocaleString("en-US");
  if (l < kM) { const c = camBlock(l, kM, [{ s0: 1.0, s1: 1.07 }], 540, 1100);
    const F = face(C.adv, { mouth: "smile", brow: 0.6, look: [-6, 4] }, l, { s: 2.6, hy: 860, armR: [80, 60], handR: "open" });
    let s = night("nbA", "#1a3a3a", "#040a0a") + glow(540, 900, 520, 420, 0.35) + F.svg + kumma(F);
    s += `<g transform="translate(640 1420) rotate(-6)"><rect x="-300" y="-120" width="600" height="240" rx="12" fill="#f4f0e0" stroke="#8a7a5a" stroke-width="8"/><text x="0" y="30" font-family="Barlow Condensed" font-weight="800" font-size="110" text-anchor="middle" fill="#1a3a2a">${l > kM - 12 ? money : "$ ?"}</text></g>`;
    return c.open + s + c.close + SHADE(700, 0.45) + tag("OMANI LAWYER", l - 2, 1720); }
  const k = l - kM, c = camBlock(k, len - kM, [{ s0: 1.08, s1: 1.0 }], 540, 1000);
  let s = night("nbA2", "#2a2410", "#060503") + glow(540, 960, 560, 560, 0.45);
  s += `<path d="M540,520 Q470,560 380,600 L700,600 Q610,560 540,520" fill="none" stroke="#8a8f9a" stroke-width="12"/><circle cx="540" cy="500" r="26" fill="none" stroke="#8a8f9a" stroke-width="10"/>`;
  s += `<path d="M380,600 Q300,640 240,1500 L470,1500 Q500,900 520,620 Z M700,600 Q780,640 840,1500 L610,1500 Q580,900 560,620 Z" fill="#0a0a0e" fill-opacity="0.92"/><path d="M520,620 Q500,900 470,1500 M560,620 Q580,900 610,1500" stroke="${GOLD}" stroke-width="30" fill="none"/>`;
  s += `<g transform="translate(540 1240) rotate(${f2(3 * Math.sin(k * 0.15))})"><rect x="-380" y="-90" width="760" height="180" rx="20" fill="#b8f135"/><text y="40" font-family="Barlow Condensed" font-weight="800" font-size="130" text-anchor="middle" fill="#0b0d14">${money}</text></g>`;
  return c.open + s + dust(l, 16) + c.close + SHADE(700, 0.45); }

const HOOK = ["WHY THE|ROBE?", 3];
const S = { fin: q(SEG[1][0]) - 2, drape: q(SEG[2][0]) - 2, bis: q(SEG[3][0]) - 2, lift: q(SEG[4][0]) - 2, tv: q(SEG[5][0]) - 2, org: q(SEG[6][0]) - 2, off: q(SEG[7][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.fin) { sc = shHook(f, S.fin); if (f < 48) tx = textStatic(HOOK[0], HOOK[1], { size: 150, y: 370, maxW: 900 }); }
  else if (f < S.drape) sc = shFinal(f - S.fin, S.drape - S.fin, q(T_ARG) - S.fin);
  else if (f < S.bis) sc = shDrape(f - S.drape, S.bis - S.drape, [q(T_STOPS), q(T_DRAPES), q(T_ROBE2)].map((x) => x - S.drape));
  else if (f < S.lift) sc = shBisht(f - S.bis, S.lift - S.bis, [q(T_ROY), q(T_GROOM), q(T_GRAD), q(T_GIFT)].map((x) => x - S.bis - 3));
  else if (f < S.tv) sc = shLift(f - S.lift, S.tv - S.lift, q(T_INROBE) - S.lift, kFRZ - S.lift);
  else if (f < S.org) sc = shTV(f - S.tv, S.org - S.tv, q(T_SAID) - S.tv);
  else if (f < S.off) sc = shOrg(f - S.org, S.off - S.org, q(T_HON) - S.org);
  else if (f < S.end) sc = shOffer(f - S.off, S.end - S.off, q(T_MILL) - S.off);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0: Messi com a taça e o manto (loop)
  if (f < S.end && f >= S.fin) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("HONOUR|OR HIDING?", 1, l, { size: 130, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.08"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
