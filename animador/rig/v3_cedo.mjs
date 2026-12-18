// Football Mythos · #51 "Another team was already celebrating the title." — PRINCIPAL (~39 s, loop)
// Última rodada (2012, sem nomes no vídeo): o time de vermelho vence, termina em 1º e espera no gramado; o outro, em casa, perde por 2–1 nos acréscimos,
// empata e faz o 3–2 aos 93:20; campeão no saldo. Nomes só na legenda. Camisas lisas, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { runFront } from "./poses_fm.mjs";

export const TXT0 = ["Another team was already celebrating the title.", "Final day of the season. Two clubs can win the league.", "One of them finishes first and wins their game. Their players think it's over.", "They stand on the pitch, waiting to be champions.", "But the other club, at home, are losing in stoppage time. Two–one down.", "They equalize. Then the clock hits 93:20.", "The striker smashes it in. Three–two. Champions, on goal difference.", "On the other pitch, the celebration dies.", "Greatest title finish ever… or the cruelest?"];
export const PLAN = [[0.08, 3.2], [3.7, 6.76], [7.26, 11.5], [12.0, 14.74], [15.24, 19.9], [20.4, 24.18], [25.18, 29.99], [30.49, 33.13], [34.23, 37.45]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).cedo, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).cedo; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.3 * 24);
const T = { swap: 5.3, faces: 9.6, worried: 17.7, clock: 22.2, net: 26.8, score: 28.0 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[6][0]) - 2, silence: [q(SEG[5][0]) + 50, q(SEG[6][0]) - 4], T };
export const FREEZE = [];
const SE = q(QA) - 4;
export const HOLDS = [[SE + 30, N - 20]];
export let DOODLE = 0;
const C = castL1Plain("p51_cedo");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", AMB = "#ffb22e", RED = "#c8102e", SKY = "#5aa2d6";
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 5, 3, 5, 2, 5, 4, 99];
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
const reds = (l, pose) => [["red1", 220], ["red2", 540], ["red3", 860]].map(([k, x], i) => whoV("front", pose(i), C[k], x, 1890 - (i === 1 ? 0 : 30), 1.2)).join("");

// ---------- 0 · gancho = capa: placar 90+ e 2–2 em LED ----------
function shHook(l, len, o = {}) { const end = !!o.end, tail = end ? clamp((l - (len - 18)) / 14) : 0;
  if (end && l < 30) { const c = camBlock(l, 30, [{ s0: 1.04, s1: 1.1 }], 540, 1050);
    return c.open + night("bgHe", "#2a0a12", "#5a1a22") + face(C.red2, { mouth: "sad", brow: -0.7, look: [0, 14] }, l, { s: 2.8, hy: 860, cx: 400, rot: -6 }).svg + face(C.red1, { mouth: "press", brow: -0.6, look: [-6, 16] }, l, { s: 2.4, hy: 940, cx: 800, rot: 8 }).svg + c.close + SHADE(700, 0.4); }
  const push = end ? (l < 30 ? 1.35 : 1.07 - 0.07 * BZ.io(clamp((l - (len - 20)) / 19))) : 1.0 + 0.12 * BZ.out(clamp(l / len));
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 4 * Math.sin(l * 0.11), x1: 4 * Math.sin(l * 0.11) }], 540, end && l < 30 ? 1250 : 1150);
  if (!end && l >= 44) { const k = l - 44, c = camBlock(k, len - 44, [{ s0: 1.9, s1: 2.05 }], 540, 900);
    return c.open + night("bgHz", "#0a0d1c", "#2a1a12") + led(l, "90+", 2, 2, { minOp: 0.72 + 0.28 * Math.cos(l * 0.35), id: "z" }) + c.close + SHADE(700, 0.4); }
  const conf = !end ? `<g opacity="0.35">${confetti(l, [RED, "#f4f4f0"], 61, 40, 0.5)}</g>` : "";
  return c.open + night("bgH", "#0a0d1c", "#2a1a12") + conf + led(l, "90+", 2, 2, { minOp: 0.72 + 0.28 * Math.cos(l * 0.35) }) + dust(l, 12, "#ffd9a0") + c.close + SHADE(700, 0.4); }

// ---------- 1 · última rodada: tabela com dois times empatados que trocam de lugar ----------
function table(l, swap, o = {}) { let s = `<rect x="120" y="760" width="840" height="520" rx="26" fill="#0b0e14" fill-opacity="0.9" stroke="#3a4258" stroke-width="8"/><text x="170" y="850" font-family="Barlow Condensed" font-weight="800" font-size="60" fill="#8a93a8">LEAGUE · FINAL DAY</text>`;
  const rows = [[RED, o.redPts ?? "86", o.redGD ?? "+?"], [SKY, o.skyPts ?? "86", o.skyGD ?? "+?"]];
  rows.forEach(([col, pts, gd], i) => { const y = lerp(960 + i * 170, 960 + (1 - i) * 170, BZ.io(clamp(swap))) ;
    s += `<g transform="translate(0 ${f2(y)})"><rect x="160" y="-70" width="760" height="130" rx="18" fill="#161a24"/><text x="200" y="22" font-family="Barlow Condensed" font-weight="800" font-size="70" fill="#f4f4f0">${i === 0 ? (swap > 0.5 ? 2 : 1) : (swap > 0.5 ? 1 : 2)}</text><circle cx="320" cy="0" r="40" fill="${col}" stroke="#f4f4f0" stroke-width="6"/><rect x="390" y="-18" width="230" height="36" rx="10" fill="#3a4258"/><text x="720" y="22" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#f4f4f0">${pts}</text><text x="850" y="22" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#8a93a8">${gd}</text></g>`; });
  return s; }
function shLast(l, len, kS) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1050), sw = l < kS ? 0.5 * Math.sin(l * 0.25) * 0 + 0.5 + 0.5 * Math.sin(l * 0.3) : 0;
  if (l < kS) return c.open + night("bgL", "#0b1440", "#26357a") + table(l, 0.5 + 0.5 * Math.sin(l * 0.22)) + c.close + SHADE(700, 0.4) + tag("LAST DAY", l - 3, 1640, LIME);
  const k = l - kS, c2 = camBlock(k, len - kS, [{ s0: 1.0, s1: 1.12 }], 540, 1000), p1 = 1 + 0.06 * Math.sin(k * 0.4), p2 = 1 + 0.06 * Math.cos(k * 0.4);
  return c2.open + night("bgL2", "#2a0a12", "#06142a") + `<circle cx="300" cy="1000" r="${f2(200 * p1)}" fill="${RED}" stroke="#f4f4f0" stroke-width="12"/><circle cx="780" cy="1000" r="${f2(200 * p2)}" fill="${SKY}" stroke="#f4f4f0" stroke-width="12"/><text x="540" y="1040" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="140" text-anchor="middle" fill="#f4f4f0">×</text><text x="300" y="1040" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#f4f4f0">86</text><text x="780" y="1040" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="#f4f4f0">86</text>` + c2.close + SHADE(700, 0.4) + tag("TWO CAN WIN", k - 2, 1640, LIME); }

// ---------- 2 · o time de vermelho vence e comemora → closes rindo ----------
function shParty(l, len, kF) {
  if (l < kF) { const c = camBlock(l, kF, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
    const pose = (i) => ({ armL: [150 + 12 * Math.sin(l * 0.5 + i), -20], armR: [150 + 12 * Math.cos(l * 0.5 + i), -20], handL: "fist", handR: "fist", bob: -18 * Math.abs(Math.sin(l * 0.3 + i)), face: { mouth: "shout", brow: 0.8, eyes: i === 1 ? "happy" : undefined } });
    return c.open + pitchBg("bgP", "#2a0a12", "#5a1a22") + reds(l, pose) + confetti(l, [RED, "#f4f4f0", "#ffd24a"], 62, 70, 1) + c.close + SHADE(700, 0.4) + tag("FINAL WHISTLE · WIN", l - 3, 1720, LIME); }
  const k = l - kF, c = camBlock(k, len - kF, [{ s0: 1.02, s1: 1.1 }], 540, 1050);
  return c.open + night("bgP2", "#2a0a12", "#5a1a22") + face(C.red2, { mouth: "grin", brow: 0.8, eyes: "happy" }, l, { s: 2.6, hy: 880, cx: 360 }).svg + face(C.red1, { mouth: "shout", brow: 0.9 }, l, { s: 2.3, hy: 960, cx: 780 }).svg + confetti(l, [RED, "#f4f4f0"], 63, 50, 0.8) + c.close + SHADE(700, 0.4) + tag("IT'S OVER?", k - 2, 1720, LIME); }

// ---------- 3 · parados no gramado olhando o telão ----------
function screen(l, txt, col = "#3a4258") { return `<rect x="240" y="300" width="600" height="300" rx="16" fill="#07080c" stroke="#3a4258" stroke-width="12"/><text x="540" y="490" font-family="Barlow Condensed" font-weight="800" font-size="120" text-anchor="middle" fill="${col}">${txt}</text>` + glow(540, 450, 360, 220, 0.2 + 0.05 * Math.sin(l * 0.3), "#9ab0ff", "sc"); }
function shWait(l, len, o = {}) { const drop = o.drop ?? 0, c = camBlock(l, len, [{ s0: 1.0, s1: o.arms ? 1.16 : 1.07 }], 540, 1250);
  const pose = (i) => { const a = lerp(6, 150, 1 - drop) * (o.arms ? 1 : 0); return { armL: o.arms ? [lerp(150, 6, drop), -20] : [6, -14], armR: o.arms ? [lerp(150, 6, drop), -20] : [6, -14], headRot: o.arms ? lerp(0, 14, drop) * (i - 1 || 1) : 0, face: { mouth: o.arms ? (drop > 0.4 ? "sad" : "shout") : "press", brow: o.arms ? lerp(0.8, -0.6, drop) : 0.5, look: [0, o.arms ? lerp(-10, 16, drop) : -14] } }; };
  return c.open + pitchBg(o.id ?? "bgW", "#1a0a12", "#3a1a2a") + screen(l, o.scr ?? "?", o.scrCol) + reds(l, pose) + (o.arms && drop < 0.3 ? confetti(l, [RED, "#f4f4f0"], 64, 40, 0.6) : "") + c.close + SHADE(700, 0.4) + tag(o.tag ?? "CHAMPIONS?", l - 3, 1720, LIME); }

// ---------- 4 · o outro clube, em casa, perde nos acréscimos (1–2) → atacante preocupado ----------
function shLosing(l, len, kW) {
  if (l < kW) { const c = camBlock(l, kW, [{ s0: 1.0, s1: 1.1 }], 540, 1100), m = 90 + Math.min(2, Math.floor(l / 40));
    return c.open + night("bgO", "#06142a", "#1a4a78") + `<g opacity="0.5">${crowd(-20, 260, 1120, 560, [SKY, "#f4f4f0", "#0b1f4a"], 65, l, 0.2, 10, 26)}</g>` + led(l, `${m}:${String(Math.floor(l / 2) % 60).padStart(2, "0")}`, 1, 2, { sc: 0.85, y: 1250, id: "o" }) + c.close + SHADE(700, 0.4) + tag("STOPPAGE TIME", l - 3, 1720, LIME); }
  const k = l - kW, c = camBlock(k, len - kW, [{ s0: 1.02, s1: 1.1 }], 540, 1050);
  return c.open + night("bgO2", "#3a1030", "#0a2a5a") + face(C.sky, { mouth: k % 30 < 15 ? "press" : "o", brow: -0.5, look: [14 * Math.sin(k * 0.25), -8] }, l, { s: 3.0 + 0.004 * k, hy: 830, rot: 4 * Math.sin(k * 0.17) }).svg + `<circle cx="${f2(700 + 4 * Math.sin(k))}" cy="${f2(700 + (k * 9) % 300)}" r="14" fill="#cfe8ff" fill-opacity="0.8"/>` + led(l, `92:${String(Math.floor(k / 2) % 60).padStart(2, "0")}`, 1, 2, { sc: 0.42, y: 1560, id: "o2" }) + dust(l, 12) + c.close + SHADE(700, 0.4) + tag("2–1 DOWN", k - 2, 1820, LIME); }

// ---------- 5 · empatam (2–2) → o relógio chega a 93:20 ----------
function shClock(l, len, kC) {
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.12, s1: 1.0 }], 540, 1150), u = clamp((l - 4) / 6);
    return c.open + night("bgE", "#06142a", "#1a4a78") + confetti(l, [SKY, "#f4f4f0"], 66, 50, 1) + led(l, "92:00", 2 * (u > 0.5) + (u > 0.5 ? 0 : 1) - (u > 0.5 ? 0 : 0), 2, { sc: 0.9, y: 1200, id: "e" }).replace(/>([12])–2</, (m, a) => `>${u > 0.5 ? 2 : 1}–2<`) + c.close + SHADE(700, 0.4) + tag("2–2", l - 8, 1720, LIME); }
  const k = l - kC, c = camBlock(k, len - kC, [{ s0: 1.0, s1: 1.35 }], 540, 1000), sec = Math.min(20, 14 + Math.floor(k / 4));
  let s = night("bgK", "#07080c", "#1a1510") + `<text x="540" y="1100" font-family="Barlow Condensed" font-weight="800" font-size="330" text-anchor="middle" fill="${AMB}">93:${String(sec).padStart(2, "0")}</text>` + glow(540, 1000, 480, 280, 0.25, AMB, "k");
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 6 · o atacante finaliza → rede → 3–2 e a tabela troca (campeão no saldo) ----------
function shGoal(l, len, kN, kS) {
  if (l < kN) { const c = camBlock(l, kN, [{ s0: 1.0, s1: 1.12 }], 540, 1300);
    return c.open + pitchBg("bgG", "#06142a", "#1a4a78") + whoV("front", runFront(l * 0.4, { face: { mouth: "shout", brow: 0.9, look: [0, 10] } }), C.sky, 540, 1890, 1.4) + `<circle cx="${f2(600 + 14 * l)}" cy="${f2(1850 - 30 * l)}" r="30" fill="#fff" stroke="#111" stroke-width="5"/>` + dust(l, 10) + c.close + SHADE(700, 0.4) + tag("THE STRIKER", l - 2, 1640, LIME); }
  if (l < kS) { const g = l - kN, c = camBlock(g, kS - kN, [{ s0: 1.12, s1: 1.0 }], 540, 900), bulge = 46 * Math.sin(Math.PI * clamp(g / 12));
    let s = night("bgN", "#06142a", "#1a4a78") + `<rect x="140" y="560" width="800" height="520" fill="#e8ecf0" fill-opacity="0.12" stroke="#f4f4f0" stroke-width="14"/>`;
    for (let i = 0; i < 12; i++) s += `<path d="M${180 + i * 64},570 Q${180 + i * 64 + bulge * 0.3},${820 - bulge} ${180 + i * 64},1070" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
    for (let j = 0; j < 8; j++) s += `<path d="M150,${600 + j * 62} Q540,${600 + j * 62 - bulge} 930,${600 + j * 62}" stroke="#c8d0dc" stroke-width="3" fill="none"/>`;
    s += `<circle cx="${f2(540 + 6 * Math.sin(g))}" cy="${f2(820 - bulge * 0.6)}" r="30" fill="#fff" stroke="#111" stroke-width="5"/>` + glow(540, 820, 300, 220, 0.4 * (1 - clamp(g / 20)), "#ffffff", "n");
    return c.open + s + confetti(g, [SKY, "#f4f4f0", "#0b1f4a"], 67, 80, 1.3) + c.close + SHADE(700, 0.4) + tag("3–2", g - 2, 1720, LIME); }
  const k = l - kS, c = camBlock(k, len - kS, [{ s0: 1.0, s1: 1.08 }], 540, 1050);
  return c.open + night("bgT", "#2a7ac0", "#0a2a5a") + table(l, clamp((k - 6) / 14), { redPts: "89", skyPts: "89", redGD: "+56", skyGD: "+64" }) + confetti(l, [SKY, "#f4f4f0"], 68, 50, 0.8) + c.close + SHADE(700, 0.4) + tag("GOAL DIFFERENCE", k - 4, 1720, LIME); }

const S = { last: q(SEG[1][0]) - 2, party: q(SEG[2][0]) - 2, wait: q(SEG[3][0]) - 2, lose: q(SEG[4][0]) - 2, clock: q(SEG[5][0]) - 2, goal: q(SEG[6][0]) - 2, dies: q(SEG[7][0]) - 2, end: SE };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.last) { sc = shHook(f, S.last); tx = textStatic("ONE TEAM ALREADY", 99, { size: 112, y: 370, maxW: 900 }) + textStatic("CELEBRATED", 0, { size: 112, y: 370 + 108, maxW: 900 }); }
  else if (f < S.party) sc = shLast(f - S.last, S.party - S.last, q(T.swap) - S.last);
  else if (f < S.wait) sc = shParty(f - S.party, S.wait - S.party, q(T.faces) - S.party);
  else if (f < S.lose) sc = shWait(f - S.wait, S.lose - S.wait, { scr: "?" });
  else if (f < S.clock) sc = shLosing(f - S.lose, S.clock - S.lose, q(T.worried) - S.lose);
  else if (f < S.goal) sc = shClock(f - S.clock, S.goal - S.clock, q(T.clock) - S.clock);
  else if (f < S.dies) sc = shGoal(f - S.goal, S.dies - S.goal, q(T.net) - S.goal, q(T.score) - S.goal);
  else if (f < S.end && f - S.dies >= 46) { const k = f - S.dies - 46, c = camBlock(k, S.end - S.dies - 46, [{ s0: 1.02, s1: 1.12 }], 540, 1050); sc = c.open + night("bgD2", "#2a0a12", "#140610") + face(C.red3, { mouth: "sad", brow: -0.8, eyes: k > 10 ? "closed" : undefined, look: [0, 16] }, f, { s: 3.0, hy: 860, rot: -4 + 0.2 * k }).svg + dust(f, 10, "#ffb0b0") + c.close + SHADE(700, 0.4) + tag("SO CLOSE", k - 2, 1720, LIME); }
  else if (f < S.end) { const l = f - S.dies; sc = shWait(l, S.end - S.dies, { id: "bgD", arms: true, drop: BZ.io(clamp((l - 6) / 50)), scr: "3–2", scrCol: SKY, tag: "IT DIES" }); }
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.last) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("GREATEST|OR CRUELEST?", 1, l, { size: 120, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.08"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
