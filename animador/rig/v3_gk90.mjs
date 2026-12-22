// Football Mythos · #90 "Longer Than Beckham's Halfway Goal? Wait For #1" — PRINCIPAL (~40 s, loop) · ranking-contagem
// Gols de goleiro mais longos: Lonergan (Preston, 02/10/2004), Robinson (Tottenham, 2007), Howard (Everton, 2012), Begović (Stoke, 2013, 91,9 m, 13 s), King (Newport, 2021, 96,01 m, recorde oficial).
// Fechamento trocado de "Almost double Beckham's" (impreciso: o gol do Beckham tem ~57 m) para "Far longer than Beckham's halfway goal". Goleiros genéricos, sem escudos. v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Longer than Beckham's halfway goal? Wait for number one.", "Beckham scored from halfway in 1996. These keepers went further.", "Number five. Andy Lonergan, Preston, 2004.", "A huge kick from his own box.", "Number four. Paul Robinson, Tottenham, 2007.", "A free kick from deep in his own half.", "Number three. Tim Howard, Everton, 2012.", "The wind grabs his clearance.", "Number two. Asmir Begović, Stoke, 2013.", "Thirteen seconds in. 91.9 metres.", "A world record… for a while.", "Before number one: did we leave a longer one out? Beckham fans, tell us.", "Number one. Tom King, Newport, 2021.", "A simple goal kick. The wind takes it.", "96 metres. The official record.", "Far longer than Beckham's halfway goal."];
export const PLAN = [[0.08, 3.0], [3.2, 6.94], [7.14, 9.43], [9.63, 11.39], [11.59, 14.02], [14.22, 16.1], [16.3, 18.5], [18.7, 20.36], [20.56, 22.94], [23.14, 26.24], [26.44, 27.7], [27.9, 30.42], [31.02, 33.17], [33.37, 35.19], [35.39, 37.58], [37.78, 39.4]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).gk90, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).gk90; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.0 * 24);
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[12][0]), silence: [q(SEG[11][1]) + 2, q(SEG[12][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(QB) + 4, N - 4]];
export let DOODLE = 0;
const C = castL1Plain("p90_goleiros");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 0, 2, 2, 2, 3, 2, 1, 2, 3, 2, 2, 2, 5, 0, 99];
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

const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
const wind = (l, n = 10, op = 0.35) => Array.from({ length: n }, (_, i) => { const R = rng(900 + i), y = 300 + R() * 1400, x = ((R() * 1400 + l * (30 + 20 * R())) % 1600) - 300; return `<path d="M${f2(x)},${f2(y)} q120,-20 240,0" stroke="#e8f4ff" stroke-width="${f2(4 + 6 * R())}" fill="none" stroke-linecap="round" stroke-opacity="${op}"/>`; }).join("");
// campo de lado (do gol da esquerda ao da direita), com a linha do meio; u = 0..1 posição da bola no comprimento
const FX0 = 60, FX1 = 1020, FY = 1500;
function sidePitch(id, sky = ["#0e2a5a", "#3a6ab0"]) { let s = bg(id, sky[1], sky[0]) + crowd(-20, 900, 1120, 440, ["#c8102e", "#1a4ab8", "#f2c40c", "#f4f4f0", "#2a2420"], 50, FR, 0.5, 10, 24);
  s += `<path d="M0,${FY - 160} L1080,${FY - 160} L1080,1920 L0,1920Z" fill="#2a8a3a"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140}" y="${FY - 160}" width="70" height="${1920 - FY + 160}" fill="#33994a"/>`).join("");
  s += `<line x1="540" y1="${FY - 160}" x2="540" y2="1920" stroke="#f4f4f0" stroke-width="8"/><line x1="0" y1="${FY + 40}" x2="1080" y2="${FY + 40}" stroke="#f4f4f0" stroke-width="5" stroke-opacity="0.5"/>`;
  const goalS = (x, dir) => `<path d="M${x},${FY + 40} L${x},${FY - 140} L${x + dir * 50},${FY - 120} L${x + dir * 50},${FY + 40}" stroke="#f4f4f0" stroke-width="10" fill="#f4f4f0" fill-opacity="0.12"/>`;
  return s + goalS(FX0, -1) + goalS(FX1, 1) + `<rect x="${FX0}" y="${FY - 100}" width="150" height="140" fill="none" stroke="#f4f4f0" stroke-width="4" stroke-opacity="0.6"/><rect x="${FX1 - 150}" y="${FY - 100}" width="150" height="140" fill="none" stroke="#f4f4f0" stroke-width="4" stroke-opacity="0.6"/>`; }
// chute longo de lado: a bola sai de x0 e chega ao gol da direita com quique; câmera segue a bola
function longKick(l, len, o) { const kick = o.kick ?? 8, fly = o.fly ?? (len - kick - 10), u = clamp((l - kick) / fly), x0 = o.x0 ?? 140, bx = lerp(x0, FX1 - 10, u);
  const hMax = o.h ?? 520, bounce = o.bounce ?? 0.8; let by;
  if (u < bounce) by = FY - 10 - hMax * Math.sin(Math.PI * u / bounce); else by = FY - 10 - (hMax * 0.25) * Math.sin(Math.PI * (u - bounce) / (1 - bounce));
  const camX = clamp(bx, 330, 750), c = camBlock(l, len, [{ s0: 1.55, s1: 1.55 }], camX, FY - 260);
  let s = sidePitch(o.id) + (o.wind ? wind(l, 12, 0.4) : "");
  s += whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: u > 0.85 ? "o" : "press", brow: 0.9, look: [-10, -6] } }, o.rival, FX1 - 70, FY + 60, 0.55);
  s += whoV("front", l < kick ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, o.who, x0 - 20, FY + 60, 0.55);
  s += `<ellipse cx="${f2(bx)}" cy="${FY + 30}" rx="${f2(26 - 12 * clamp((FY - by) / hMax))}" ry="7" fill="#000" fill-opacity="0.3"/>` + ball(bx, by, 22);
  if (u >= 1) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.3 * clamp(1 - (l - kick - fly) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.4); }
// cartão de posição do ranking: número grande + rosto do goleiro
function rankCard(l, len, M, n, name, year, col, id) { const kc = Math.round(len * 0.55), cl = l >= kc, k = cl ? l - kc : l, c = camBlock(k, cl ? len - kc : kc, [{ s0: cl ? 1.12 : 1.0, s1: cl ? 1.3 : 1.1 }], 540, cl ? 900 : 1000);
  let s = bg(id, col, "#06080e") + `<text x="${f2((cl ? 900 : 540) + 30 * Math.sin(l * 0.12))}" y="${f2((cl ? 760 : 1300) + 20 * Math.cos(l * 0.1))}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${cl ? 300 : 900}" text-anchor="middle" fill="#f4f4f0" fill-opacity="${cl ? 0.25 : 0.18}">#${n}</text>`;
  s += face(M, { mouth: "press", brow: 0.7, look: cl ? [-6, 0] : [0, 0] }, l, { s: cl ? 3.1 : 2.6, hy: cl ? 760 : 820, armL: [6, -100], armR: [6, -100] });
  return c.open + s + c.close + SHADE(720, 0.4) + tag(`#${n} · ${name} · ${year}`, l - 2, 1720, YEL); }

// ---------- 0 · gancho = capa: Beckham jovem pequeno (esq.) olhando pra cima; goleiro genérico (dir., ~60%) chutando, bola vindo na câmera ----------
function shHook(l, len, o = {}) { const end = !!o.end, k = end ? 99 : l, grow = end ? 0.2 : clamp((l - 24) / 18), streak = !end && l >= 42;
  const c = !end && l >= 42 ? camBlock(l - 42, len - 42, [{ s0: 1.2, s1: 1.3 }], 640, 700) : camBlock(l, end ? len : 42, [{ s0: 1.0, s1: 1.05 }], 560, 1050);
  let s = bg("bgH", "#1a3a8a", "#030818") + wind(l, 14, 0.3);
  s += face(C.gkHook, { mouth: k >= 12 ? "shout" : "press", brow: 1.0, look: [0, 4] }, l, { s: 2.7, hy: 780, cx: 700, armL: [120, 0], armR: [40, -40] });
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "o", brow: 1.0, look: [6, -12] } }, C.beck, 190, 1920, 0.95);
  if (!streak) s += ball(lerp(760, 640, grow), lerp(1500, 1250, grow), lerp(60, 230, BZ.in(grow)));
  else s += `<path d="M${f2(640 - (l - 42) * 40)},700 L1080,${f2(300 - (l - 42) * 10)}" stroke="#f4f4f0" stroke-width="18" stroke-linecap="round" stroke-opacity="0.6"/>` + ball(640 - (l - 42) * 40 + 30, 690, 50);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · Beckham do meio-campo, 1996 → corte para goleiro na própria área ----------
function shBeckham(l, len) { const kc = Math.round(len * 0.62);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.4, s1: 1.4 }], clamp(lerp(540, 900, clamp((l - 12) / (kc - 14))), 380, 700), FY - 260);
    let s = sidePitch("bgB") + `<line x1="540" y1="${FY - 160}" x2="540" y2="1920" stroke="${YEL}" stroke-width="${f2(8 + 8 * Math.sin(l * 0.3))}"/>`;
    const u = clamp((l - 12) / (kc - 14)), bx = lerp(540, FX1 - 10, u), by = FY - 10 - 420 * Math.sin(Math.PI * Math.min(1, u * 1.05));
    s += whoV("front", l < 12 ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.7 } } : { armL: [120, 0], armR: [60, -20], face: { mouth: "grin", brow: 0.6 } }, C.beck, 520, FY + 60, 0.55) + ball(bx, by, 22);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("HALFWAY · 1996", l - 3, 1720, YEL); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
  return c.open + bg("bgB2", "#1a3a8a", "#030818") + wind(l, 10, 0.3) + face(C.gkHook, { mouth: "press", brow: 0.8, look: [10, -6] }, l, { s: 2.8, hy: 800 }) + c.close + SHADE(720, 0.4) + tag("KEEPERS WENT FURTHER", k - 2, 1720, LIME); }

// ---------- 9 · Begović: cronômetro 0:13 + régua de 91,9 m ----------
function shBegovic(l, len) { const kc = Math.round(len * 0.42);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1000), sec = Math.min(13, Math.floor(l / 2) + 6);
    return c.open + bg("bgW", "#2a2d34", "#06080e") + `<g transform="translate(540 1000)"><circle r="300" fill="#14161c" stroke="${YEL}" stroke-width="16"/><text y="70" font-family="Barlow Condensed" font-weight="800" font-size="210" text-anchor="middle" fill="${YEL}">0:${String(sec).padStart(2, "0")}</text><rect x="-40" y="-360" width="80" height="60" rx="10" fill="${YEL}"/></g>` + c.close + SHADE(720, 0.4); }
  const k = l - kc, ln = len - kc, u = BZ.out(clamp(k / (ln * 0.7)));
  return longKick(k, ln, { id: "bgW2", who: C.beg, rival: C.rival, kick: 2, fly: ln * 0.75, h: 560, bounce: 0.85 }) + `<g transform="translate(540 1720)"><rect x="-460" y="-50" width="920" height="100" rx="16" fill="#14161c" fill-opacity="0.85"/><rect x="-440" y="-20" width="${f2(880 * u)}" height="40" rx="10" fill="${YEL}"/><text x="0" y="-70" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="80" text-anchor="middle" fill="#f4f4f0">${(91.9 * u).toFixed(1)} m</text></g>`; }

// ---------- 10 · recorde mundial… por um tempo (troféu de recorde que racha) ----------
function shRecord(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12 }], 540, 1000), crack = clamp((l - len * 0.55) / 8);
  let s = bg("bgR", "#c8901a", "#2a1404") + glow(540, 1000, 500, 500, 0.5, "#ffe27a", "r") + `<g transform="translate(540 1000)"><rect x="-320" y="-200" width="640" height="400" rx="24" fill="#f4e8c8" stroke="#8a6a08" stroke-width="12"/><text y="-60" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="middle" fill="#8a6a08">WORLD RECORD</text><text y="90" font-family="Barlow Condensed" font-weight="800" font-size="160" text-anchor="middle" fill="#14161c">91.9 m</text>` +
    (crack > 0 ? `<path d="M-40,-200 L10,-80 L-30,20 L30,120 L0,200" stroke="#14161c" stroke-width="${f2(10 * crack)}" fill="none"/>` : "") + `</g>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("…FOR A WHILE", l - 10, 1720, YEL); }

// ---------- 11 · antes do #1: esquecemos algum? Beckham de braços cruzados + interrogação gigante ----------
function shAsk(l, len) { const kc = Math.round(len * 0.5), cl = l >= kc, k = cl ? l - kc : l, c = camBlock(k, cl ? len - kc : kc, [{ s0: cl ? 1.5 : 1.0, s1: cl ? 1.6 : 1.05 }], cl ? 380 : 540, cl ? 1000 : 1150);
  let s = bg("bgQ", "#8a1a2a", "#14030a") + `<text x="780" y="1350" font-family="Barlow Condensed" font-weight="800" font-size="${f2(700 + 30 * Math.sin(l * 0.3))}" text-anchor="middle" fill="${YEL}" fill-opacity="0.9">?</text>`;
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "press", brow: 0.9, look: [10, -4] }, headRot: 6 * Math.sin(l * 0.15) }, C.beck, 360, 1900, 1.25);
  return c.open + s + c.close + SHADE(720, 0.45) + tag("DID WE FORGET ONE?", l - 3, 1720, YEL); }

// ---------- 14 · 96 m: régua compara com a linha do meio-campo ----------
function shRuler(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1100), u = BZ.out(clamp(l / (len * 0.6)));
  let s = sidePitch("bgM") + `<g transform="translate(0 0)"><rect x="40" y="1640" width="1000" height="70" rx="14" fill="#14161c" fill-opacity="0.85"/><rect x="60" y="1655" width="${f2(940 * u)}" height="40" rx="10" fill="${YEL}"/><rect x="60" y="1760" width="${f2(940 * 0.55)}" height="30" rx="8" fill="#f4f4f0" fill-opacity="0.7"/>` +
    `<text x="${f2(60 + 940 * u)}" y="1620" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="90" text-anchor="end" fill="${YEL}">${(96 * u).toFixed(0)} m</text><text x="${f2(60 + 940 * 0.55 + 10)}" y="1790" font-family="Barlow Condensed" font-weight="800" font-size="44" fill="#f4f4f0">HALFWAY</text></g>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

const S = SEG.map(([a]) => q(a) - 2);
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const i = S.findIndex((s, j) => f >= s && (j === S.length - 1 || f < S[j + 1])), l = f - S[i], len = (i < S.length - 1 ? S[i + 1] : N) - S[i];
  if (f < S[1]) { sc = shHook(f, S[1]); tx = textStatic("LONGER THAN", 99, { size: 110, y: 300, maxW: 900 }) + textStatic("BECKHAM?", 0, { size: 130, y: 300 + 116, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("WAIT FOR #1", 99, { size: 56, y: 300 + 220, maxW: 900 }); }
  else if (i === 1) sc = shBeckham(l, len);
  else if (i === 2) sc = rankCard(l, len, C.lon, 5, "LONERGAN", 2004, "#2b6a3a", "bg2");
  else if (i === 3) sc = longKick(l, len, { id: "bg3", who: C.lon, rival: C.rival, kick: 4, fly: len - 12, h: 480, bounce: 0.78 });
  else if (i === 4) sc = rankCard(l, len, C.rob, 4, "ROBINSON", 2007, "#a8800a", "bg4");
  else if (i === 5) sc = longKick(l, len, { id: "bg5", who: C.rob, rival: C.rival, x0: 360, kick: 4, fly: len - 12, h: 520, bounce: 0.8 });
  else if (i === 6) sc = rankCard(l, len, C.how, 3, "HOWARD", 2012, "#4a4f5a", "bg6");
  else if (i === 7) { const kc = Math.round(len * 0.55); sc = l < kc ? longKick(l, kc, { id: "bg7", who: C.how, rival: C.rival, kick: 2, fly: kc - 4, h: 600, bounce: 0.82, wind: true })
      : (() => { const c = camBlock(l - kc, len - kc, [{ s0: 1.0, s1: 1.08 }], 540, 1000); return c.open + bg("bg7b", "#4a4f5a", "#0a0c10") + wind(l, 10, 0.3) + face(C.how, { mouth: "press", brow: 0.6, look: [0, 0] }, l, { s: 2.9, hy: 780, armL: [60, 60], armR: [60, 60], handL: "open", handR: "open" }) + c.close + SHADE(720, 0.4) + tag("NO CELEBRATION", l - kc - 2, 1720, "#9adfff"); })(); }
  else if (i === 8) sc = rankCard(l, len, C.beg, 2, "BEGOVIĆ", 2013, "#3a3d44", "bg8");
  else if (i === 9) sc = shBegovic(l, len);
  else if (i === 10) sc = shRecord(l, len);
  else if (i === 11) sc = shAsk(l, len);
  else if (i === 12) sc = rankCard(l, len, C.king, 1, "KING", 2021, "#c84a1a", "bg12");
  else if (i === 13) sc = longKick(l, len, { id: "bg13", who: C.king, rival: C.rival, kick: 6, fly: len - 10, h: 620, bounce: 0.84, wind: true });
  else if (i === 14) sc = shRuler(l, len);
  else { const kE = Math.round(len * 0.45); sc = l < kE ? (() => { const c = camBlock(l, kE, [{ s0: 1.0, s1: 1.06 }], 540, 1000); return c.open + bg("bgE", "#c84a1a", "#1a0602") + `<text x="540" y="1150" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="360" text-anchor="middle" fill="${YEL}">96 m</text><text x="540" y="1320" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#f4f4f0">OFFICIAL RECORD</text>` + c.close + SHADE(720, 0.4); })() : shHook(l - kE, len - kE, { end: true }); }
  if (f >= S[1] && f < S[S.length - 1]) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S[S.length - 1]) tx += text("FAR LONGER THAN BECKHAM'S.", 3, f - S[S.length - 1], { size: 96, y: 330, maxW: 900, style: "blur", stagger: 1 });
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.1"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
