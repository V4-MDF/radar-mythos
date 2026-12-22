// Football Mythos · #118 "Tevez's Snood Is Banned. Why? #7" — LEVE (~24 s, loop) · origem de regra (série #7).
// Camisa celeste lisa (sem escudo, sem patrocinador). Messi/Ronaldo só como silhuetas com "?" (não aparecem usando gola). Cicatriz do Tevez não desenhada.
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Tevez's snood is banned. Why?", "Winter 2010. Premier League stars wrap their necks.", "Tevez. Nasri. Balotelli. Warm, stylish, everywhere.", "But football's lawmakers were watching…", "March 2011. They meet. The snood is on the table.", "Messi or Ronaldo: who'd have rocked it better?", "Their fear: a rival grabs it… and pulls you by the neck. Banned ever since…"];
export const PLAN = [[0.06, 2.7], [3.0, 5.98], [6.28, 10.02], [10.32, 12.26], [12.56, 15.5], [15.8, 18.17], [18.97, 23.01]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).snood, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).snood; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.4 * 24);
const T = { nasri: 6.82, bal: 7.43, warm: 8.25, meet: 13.78, table: 15.17, grabs: 20.06, neck: 21.29, banned: 21.78 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[5][1]) + 2, q(SEG[6][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.neck) - 2, q(T.neck) + 14]];
export let DOODLE = 0;
const C = castL1Plain("p118_snood");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${(1 - amp * 0.3 * k).toFixed(4)} ${(1 + amp * k).toFixed(4)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 5, 5, 2, 5, 0, 4];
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
const snow = (l, n = 40) => { let s = ""; for (let i = 0; i < n; i++) { const R = rng(3300 + i), r = 2 + R() * 5, x = (R() * 1080 + 40 * Math.sin(l * 0.04 + i)) % 1080, y = ((R() * 1920 + l * (2 + R() * 3)) % 1980) - 30;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="#fff" fill-opacity="${f2(0.3 + 0.4 * R())}"/>`; } return s; };
const ball = (x, y, r = 30) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
// gola (snood) preta de lã no pescoço. Close: cx, hy (centro da cabeça), S. up 0..1 sobe até o queixo
const snood = (cx, hy, S, up = 0, pull = 0) => { const y = hy + lerp(132, 100, up) * S, w = 112 * S, h = lerp(50, 72, up) * S;
  return `<g transform="translate(${f2(cx + pull * 60 * S)} ${f2(y)}) rotate(${f2(pull * 10)})"><rect x="${f2(-w / 2)}" y="${f2(-h / 2)}" width="${f2(w)}" height="${f2(h)}" rx="${f2(22 * S)}" fill="#16171b" stroke="#000" stroke-width="${f2(2 * S)}"/>` +
    [-0.3, 0, 0.3].map((k) => `<path d="M${f2(-w / 2 + 8 * S)},${f2(k * h)} Q0,${f2(k * h + 6 * S)} ${f2(w / 2 - 8 * S)},${f2(k * h)}" stroke="#2e3036" stroke-width="${f2(3 * S)}" fill="none"/>`).join("") + `</g>`; };
const breath = (x, y, l, u = 1) => { let s = ""; for (let i = 0; i < 3; i++) { const p = ((l * 0.035) + i / 3) % 1; s += `<ellipse cx="${f2(x + 40 * p * u)}" cy="${f2(y - 60 * p * u)}" rx="${f2((20 + 50 * p) * u)}" ry="${f2((12 + 26 * p) * u)}" fill="#e8f0ff" fill-opacity="${f2(0.28 * (1 - p))}"/>`; } return s; };
function closeS(M, l, o = {}) { const S = o.s ?? 3.2, hy = o.hy ?? 760, cx = o.cx ?? 540;
  let s = face(M, { mouth: o.mouth ?? "press", brow: o.brow ?? 0.5, look: o.look ?? [0, 0] }, l, { s: S, hy, cx, rot: o.rot ?? 0, armR: o.armR, handR: o.handR, armL: o.armL, handL: o.handL });
  s += snood(cx, hy, S, o.up ?? 0.4, o.pull ?? 0);
  if (o.breath !== false) s += breath(cx + 60 * S, hy + 50 * S, l, S / 3.2);
  return s; }
const stamp = (t, l, x = 540, y = 1100, sz = 200, rot = -10) => { const u = BZ.out(clamp(l / 6)); return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f2(1.6 - 0.6 * u)})" opacity="${f2(clamp(l / 3))}"><rect x="${-sz * 2}" y="${-sz * 0.62}" width="${sz * 4}" height="${sz * 1.24}" rx="20" fill="none" stroke="${RED}" stroke-width="20"/><text y="${sz * 0.36}" font-family="Barlow Condensed" font-weight="800" font-size="${sz}" text-anchor="middle" fill="${RED}">${t}</text></g>`; };

// ---------- 0 · gancho = capa: Tevez com a gola. A cada 0,5 s: vapor → puxa a gola → olhar → close na gola ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 0 : Math.min(4, Math.floor(l / 12));
  const up = end ? 0.2 : b === 1 ? lerp(0.2, 0.75, BZ.out(clamp((l - 12) / 8))) : b >= 2 ? 0.75 : 0.2;
  const push = end ? 1.0 + 0.15 * (1 - BZ.io(clamp(l / len))) : b < 3 ? 1.0 + 0.05 * BZ.io(clamp(l / 36)) : b === 3 ? 1.05 + 0.3 * BZ.io(clamp((l - 36) / 9)) : 1.35 - 0.2 * BZ.io(clamp((l - 48) / Math.max(1, len - 48)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, b >= 3 ? 1150 : 950);
  let s = bg("bgH", "#1e3a6a", "#040814") + glow(540, 900, 560, 520, 0.35, "#a8d8ff", "h") + closeS(C.tev, l, { up, look: b === 2 ? [8, 0] : [0, 0], brow: 0.8, mouth: "press", armR: b === 1 ? [40, 140] : undefined, handR: "fist" });
  return c.open + s + snow(l) + c.close + SHADE(700, 0.4); }

// ---------- 1 · inverno de 2010: gola no aquecimento, no banco, no gol (3 cortes) ----------
const field = (id) => bg(id, "#2a4a7a", "#060a14") + crowd(-20, 600, 1120, 560, ["#8ec5ea", "#f4f4f0", "#1c2a44", "#c8102e"], 50, FR, 0.6, 10, 24) + `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
function shWinter(l, len) { const k3 = Math.round(len / 3), i = Math.min(2, Math.floor(l / k3)), k = l - i * k3, c = camBlock(k, k3, [{ s0: [1.0, 1.15, 1.3][i], s1: [1.06, 1.22, 1.38][i] }], 540, [1400, 1300, 1000][i]);
  let s;
  if (i === 0) { s = field("bgW1") + whoV("front", runFront(l * 0.45, { face: { mouth: "press", brow: 0.5 } }), C.nas, 540, 1900, 1.2) + snood(540, 1900 - 815 * 1.2, 1.2, 0.6) + ball(620, 1880); }
  else if (i === 1) { s = bg("bgW2", "#2a3a5a", "#060a14") + `<rect y="1350" width="1080" height="570" fill="#2a2d34"/><rect x="60" y="1200" width="960" height="160" rx="20" fill="#1a3a5a"/>` +
    [270, 540, 810].map((x, j) => whoV("front", { armL: [20, 60], armR: [20, 60], face: { mouth: "press", brow: 0.2 } }, [C.bal, C.tev, C.nas][j], x, 1700, 0.9) + snood(x, 1700 - 815 * 0.9, 0.9, 0.7)).join(""); }
  else { s = field("bgW3") + `<path d="M190,1250 L190,700 L890,700 L890,1250" stroke="#f4f4f0" stroke-width="22" fill="none"/>` + whoV("front", { armL: [100, 10], armR: [100, 10], handL: "open", handR: "open", face: { mouth: "press", brow: 0.7 } }, C.riv, 540, 1800, 1.05) + snood(540, 1800 - 815 * 1.05, 1.05, 0.6); }
  return c.open + s + snow(l, 30) + c.close + SHADE(720, 0.4) + tag("SNOODS EVERYWHERE", l - 6, 1720); }

// ---------- 2 · Tevez, Nasri, Balotelli lado a lado, cada um ajeitando a sua (corte a cada nome) ----------
function shThree(l, len) { const kN = q(T.nasri) - S.three, kB = q(T.bal) - S.three, kW = q(T.warm) - S.three, i = l < kN ? 0 : l < kB ? 1 : l < kW ? 2 : 3;
  const M = [C.tev, C.nas, C.bal];
  if (i < 3) { const k = l - [0, kN, kB][i], c = camBlock(k, 14, [{ s0: 1.0, s1: 1.06 }], 540, 950);
    return c.open + bg("bgT" + i, ["#1e3a6a", "#2a2a5a", "#1a4a5a"][i], "#040814") + closeS(M[i], l, { up: 0.5 + 0.4 * BZ.io(clamp(k / 10)), armR: [40, 140], handR: "fist", mouth: i === 2 ? "smile" : "press", brow: 0.4 }) + snow(l, 20) + c.close + SHADE(700, 0.4) + tag(["TEVEZ", "NASRI", "BALOTELLI"][i], k - 2, 1720); }
  const k = l - kW, c = camBlock(k, len - kW, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  let s = bg("bgT3", "#1e3a6a", "#040814");
  [0, 1, 2].forEach((j) => { s += closeS(M[j], l + j * 9, { s: 1.45, hy: 1000, cx: 200 + j * 340, up: 0.8, look: [0, 0], mouth: j === 2 ? "smile" : "press", breath: true }); });
  return c.open + s + snow(l, 30) + c.close + SHADE(700, 0.35); }

// ---------- 3 · os legisladores observando: silhuetas de terno atrás da janela, binóculo ----------
function shWatch(l, len) { const kc = Math.round(len * 0.55), cl = l >= kc, k = cl ? l - kc : l, c = cl ? camBlock(k, len - kc, [{ s0: 1.5, s1: 1.6 }], 600, 1050) : camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1000);
  let s = bg("bgL", "#2a2d34", "#0a0b0e") + `<rect x="100" y="420" width="880" height="1060" fill="#3a5a7a"/>` + glow(540, 900, 500, 500, 0.4, "#c8e0ff", "w");
  s += `<g filter="url(#silDark)">` + whoV("front", { armL: [6, -100], armR: [6, -100] }, C.suit1, 360, 2200, 1.3) + whoV("front", { armL: [70, 150], armR: [70, 150], handL: "fist", handR: "fist" }, C.suit2, 720, 2200, 1.3) + `</g>`;
  s += `<g transform="translate(720 ${2200 - 860 * 1.3 + 120})"><circle cx="-46" r="44" fill="#14161c" stroke="#5a5f6a" stroke-width="8"/><circle cx="46" r="44" fill="#14161c" stroke="#5a5f6a" stroke-width="8"/><circle cx="-46" r="${f2(22 + 4 * Math.sin(l * 0.4))}" fill="#8ac8ff" fill-opacity="0.6"/><circle cx="46" r="${f2(22 + 4 * Math.sin(l * 0.4))}" fill="#8ac8ff" fill-opacity="0.6"/></g>`;
  s += `<rect x="100" y="420" width="880" height="1060" fill="none" stroke="#14161c" stroke-width="30"/><rect x="530" y="420" width="20" height="1060" fill="#14161c"/>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

// ---------- 4 · março de 2011: a gola sobre a mesa como prova, martelo ----------
function shTable(l, len) { const kT = q(T.table) - S.table, kM = q(T.meet) - S.table, c = l < kM ? camBlock(l, kM, [{ s0: 1.0, s1: 1.05 }], 540, 1000) : camBlock(l - kM, len - kM, [{ s0: 1.25, s1: 1.6, x0: -40, x1: 40, ease: "out" }], 540, 1250);
  let s = bg("bgM", "#3a2e24", "#0e0a06") + `<ellipse cx="540" cy="1250" rx="620" ry="300" fill="#5a3a20" stroke="#2a1a0c" stroke-width="10"/>`;
  if (l < kM) s += [[200, 900], [540, 860], [880, 900]].map(([x, y], j) => whoV("front", { armL: [20, 60], armR: [20, 60], face: { mouth: "press", brow: 0.3 } }, j % 2 ? C.suit2 : C.suit1, x, y + 700 * 0.9, 0.9)).join("") + `<ellipse cx="540" cy="1250" rx="620" ry="300" fill="#5a3a20" fill-opacity="0.9"/>`;
  s += `<g transform="translate(540 1250) rotate(-8)">` + snood(0, -100, 2.4, 0.5).replace(/translate\(0 /, "translate(0 ") + `</g>`;
  const g = l < kT - 6 ? 0.25 * BZ.io(clamp((l - kM) / Math.max(1, kT - 6 - kM))) : 0.25 + 0.75 * clamp((l - kT + 6) / 6), hit = l >= kT;
  s += `<g transform="translate(830 ${f2(1180 - 160 * (1 - g))}) rotate(${f2(hit ? -10 : -40)})"><rect x="-26" y="-140" width="52" height="200" rx="14" fill="#7a4a24" stroke="#2a1608" stroke-width="6"/><rect x="-90" y="-180" width="180" height="70" rx="20" fill="#5a3418" stroke="#2a1608" stroke-width="6"/></g>`;
  return `<g transform="${hit && l - kT < 6 ? `translate(0 ${f2(10 * Math.sin((l - kT) * 3))})` : ""}">` + c.open + s + c.close + `</g>` + SHADE(720, 0.4) + tag("MARCH 2011", l - 4, 1720, YEL); }

// ---------- 5 · duelo: duas silhuetas com "?" e uma gola flutuando entre elas ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.12 : 1.0, s1: sw ? 1.22 : 1.08, x0: sw ? 30 : -30, x1: sw ? -30 : 30 }], 540, 1100);
  let s = `<rect width="540" height="1920" fill="${sw ? "#1a3a6a" : "#3a7ad0"}"/><rect x="540" width="540" height="1920" fill="${sw ? "#5a1020" : "#d03040"}"/>`;
  s += `<g filter="url(#silDark)">` + whoV("front", { armL: [20, 10], armR: [20, 10] }, C.nas, 270, 1980, 1.3) + whoV("front", { armL: [20, 10], armR: [20, 10] }, C.tev, 810, 1980, 1.3) + `</g>`;
  s += [270, 810].map((x) => `<text x="${x}" y="1040" font-family="Barlow Condensed" font-weight="800" font-size="230" text-anchor="middle" fill="#f4f4f0" fill-opacity="0.9">?</text>`).join("");
  s += `<g transform="translate(540 ${f2(1350 + 30 * Math.sin(l * 0.15))}) rotate(${f2(10 * Math.sin(l * 0.1))})">` + snood(0, -120, 2.0, 0.5) + `</g>`;
  return c.open + s + c.close; }

// ---------- 6 · o medo: um rival agarra a gola na corrida (freeze) → carimbo BANNED → volta ao quadro 0 ----------
function shGrab(l, len) { const kG = q(T.grabs) - S.grab, kN = q(T.neck) - S.grab, kBn = q(T.banned) - S.grab, kE = len - 30;
  if (l >= kE) return shHook(l - kE, 30, { end: true });
  const lt = l >= kN - 2 && l < kN + 14 ? kN - 2 : l >= kN + 14 ? l - 16 : l, pull = clamp((lt - kG) / 10);
  const zb = l >= kBn - 16 ? 1.35 : 1.0, c = camBlock(lt, kE - 16, [{ s0: zb, s1: zb + 0.25 }], 540, l >= kBn - 16 ? 1000 : 950);
  let s = field("bgG") + closeS(C.tev, lt, { s: 2.6, hy: 780, up: 0.5, pull: 0.5 * pull, mouth: pull > 0.3 ? "shout" : "press", brow: pull > 0.3 ? -0.8 : 0.6, rot: -8 * pull, breath: false });
  const hx = lerp(1250, 620, BZ.out(clamp((lt - kG + 8) / 10))) + 60 * pull, hy = 780 + 100 * 2.6;
  s += `<g transform="translate(${f2(hx)} ${f2(hy)}) rotate(-8)"><rect x="0" y="-55" width="600" height="110" rx="40" fill="#c8102e" stroke="#4a0610" stroke-width="7"/><circle r="80" fill="#e8b48a" stroke="#6a3a1a" stroke-width="7"/>` +
    [-48, -16, 16, 48].map((y) => `<path d="M-60,${y} Q-90,${y} -80,${y + 14}" stroke="#6a3a1a" stroke-width="7" fill="none"/>`).join("") + `</g>`;
  if (l >= kBn - 16) s += `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.35 * clamp((l - kBn + 16) / 8))}"/>`;
  return c.open + s + c.close + SHADE(700, 0.4) + (l >= kBn - 16 ? stamp("BANNED", l - kBn + 16, 540, 1150, 190) : ""); }

const S = { win: q(SEG[1][0]) - 2, three: q(SEG[2][0]) - 2, watch: q(SEG[3][0]) - 2, table: q(SEG[4][0]) - 2, duel: q(SEG[5][0]) - 2, grab: q(SEG[6][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("BANNED. WHY?", 0, { size: 130, y: 330, maxW: 900 }).replace(/#b8f135/gi, RED) + `<text x="950" y="250" font-family="Barlow Condensed" font-weight="800" font-size="64" text-anchor="end" fill="#f4f4f0" fill-opacity="0.85">#7</text>`;
  if (f < S.win) { sc = shHook(f, S.win); tx = title(); }
  else if (f < S.three) sc = shWinter(f - S.win, S.three - S.win);
  else if (f < S.watch) sc = shThree(f - S.three, S.watch - S.three);
  else if (f < S.table) sc = shWatch(f - S.watch, S.table - S.watch);
  else if (f < S.duel) sc = shTable(f - S.table, S.duel - S.table);
  else if (f < S.grab) sc = shDuel(f - S.duel, S.grab - S.duel);
  else sc = shGrab(f - S.grab, N - S.grab);
  if (f >= S.win && f < S.grab) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.grab) { const l = f - S.grab, kE = N - S.grab - 30; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[6].toUpperCase(), 4, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
