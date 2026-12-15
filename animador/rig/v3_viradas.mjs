// Football Mythos · #80 "Greatest Comebacks in Football History, Ranked" — PRINCIPAL, ranking-contagem (5→1), ~44,8 s, loop.
// #5 Deportivo 2004 · #4 final de 1999 (reaproveita os dois escanteios/gols do vídeo publicado de 1999, colados pelo lote3/viradas/montar.py) ·
// #3 Liverpool 2019 · #2 Istambul 2005 · #1 Barcelona 2017. Placares de lâmpadas SEM nomes de clubes, sem escudos, sem imagem de transmissão.
// Regras de abertura do brief 14/12: quadro 0 = rosto grande de frente; os três rostos trocam no ritmo da fala (Neymar → Gerrard → Origi).
// Texto da narração enxugado para caber em 45 s (ver entrega_v1.md). v1 (15/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, SHADE, resetSat, svgFrame, vig, f2, who, stadium, BZ, clamp, rng, confetti } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { textBlock } from "./fmstyle.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["Neymar, Gerrard, Origi. Only one comeback is number one."];
const NAR = "/work/animador/lote3/narr";
let SEG = [[0.08, 3.57], [3.79, 10.2], [10.42, 16.17], [16.39, 23.14], [23.36, 30.29], [30.96, 40.87], [41.09, 43.78]], TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).viradas, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).viradas; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[6][0], QB = SEG[6][1];
export const N = q(QB) + 15;
// marcas medidas no wav montado (alinhamento por palavra, 15/12)
const M = { ger: 0.75, ori: 1.48, only: 2.07,
  n5: 3.8, champ: 5.26, then: 7.72, dscore: 8.2, out: 9.48,
  n4: 10.41, lead: 12.7, two: 14.1, united: 15.05,
  n3: 16.39, liv: 17.71, they: 20.06, last3: 20.99, nobody: 22.1, watch: 22.79,
  n2: 23.36, milan: 25.21, livs: 27.21, six: 28.54, win: 29.35, pen: 29.79,
  n1: 30.94, barca: 32.25, noteam: 34.33, eighty: 37.04, need: 37.74, lastone: 39.39, n95: 40.09, end1: SEG[5][1],
  agree: 41.09, qbar: 41.95, qor: 43.4 };
// cortes (quadros)
const K = { h: 0, s5: q(3.68), s5b: q(5.14), s5c: q(7.62), s5d: q(9.4), s4: q(10.3), s4b: q(12.55), s4c: q(14.04), s4d: q(15.0),
  s3: q(16.28), s3b: q(17.62), s3c: q(19.98), s3d: q(20.92), s3e: q(21.98), s2: q(23.24), s2b: q(25.12), s2c: q(27.12), s2d: q(29.28),
  dark: q(30.34), s1: q(30.86), s1b: q(32.16), s1c: q(34.26), s1d: q(36.98), s1e: q(38.5), s1f: q(39.33), qn: q(QA) - 2, end: N };
export const FRZ = 18;
const kG3 = q(40.38);                                          // o 6–1 (95'): freeze de 18 quadros
export const TL = { N, K, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: K.s1, silence: [K.dark + 1, K.s1 - 1], kG3 };
// trechos do vídeo publicado de 1999 (corte do elevador, v5): escanteio → 1–1 (91') e escanteio → 2–1 (93')
export const CLIPS99 = [[6.95, 6.95 + (K.s4d - K.s4c) / 24, K.s4c], [11.25, 11.25 + (K.s3 - K.s4d) / 24, K.s4d]];
export const FREEZE = [[kG3, FRZ]];
export const HOLDS = [[kG3, kG3 + FRZ], [q(QB) - 6, N]];
export let DOODLE = 0;
const C = castL1Plain("p80_viradas");
const lerp = (a, b, u) => a + (b - a) * u;
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);

let FR = 0;
function whoV(v, pose, Mm, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, Mm, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const bg = (id, c1, c2) => `<radialGradient id="${id}" cx="0.5" cy="0.4" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
function face(Mm, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, arms = o.arms ?? { armL: [6, -100], armR: [6, -100] };
  return whoV("front", { ...arms, handL: o.hand ?? "fist", handR: o.hand ?? "fist", headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, Mm, cx, hy + 700 * S, S, { close: true }); }

// ---------- placar de lâmpadas (5×7 pontos por dígito); "lit" = fração de lâmpadas acesas do placar novo (acendem uma a uma) ----------
const GL = { 0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"], 1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"], 2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"], 4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"], 5: ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  6: ["00110", "01000", "10000", "11110", "10001", "10001", "01110"], 8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"], 9: ["01110", "10001", "10001", "01111", "00001", "00010", "01100"], "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"] };
function lampBoard(cx, cy, sc, score, o = {}) { const p = 30 * sc, r = 11 * sc, chars = [...score], lit = o.lit ?? 1, col = o.col ?? "#ffd86a", W = chars.length * 6 * p + p, H = 9 * p;
  let s = `<rect x="${f2(cx - W / 2 - 20 * sc)}" y="${f2(cy - H / 2 - 20 * sc)}" width="${f2(W + 40 * sc)}" height="${f2(H + 40 * sc + (o.sub ? 80 * sc : 0))}" rx="${f2(18 * sc)}" fill="#0b0d12" stroke="#2a2f3a" stroke-width="${f2(8 * sc)}"/>`;
  let k = 0; const total = chars.reduce((a, ch) => a + (GL[ch] ?? GL[0]).join("").split("1").length - 1, 0), on = Math.round(total * lit);
  chars.forEach((ch, ci) => { const g = GL[ch] ?? GL[0]; for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) { const px = cx - W / 2 + p + ci * 6 * p + x * p + p / 2, py = cy - H / 2 + p + y * p + p / 2;
    if (g[y][x] === "1") { const lt = k++ < on; s += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(r)}" fill="${lt ? col : "#2a2a24"}"/>` + (lt ? `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(r * 1.9)}" fill="${col}" fill-opacity="0.18"/>` : ""); }
    else s += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(r * 0.8)}" fill="#1a1c20"/>`; } });
  if (o.sub) s += `<text x="${cx}" y="${f2(cy + H / 2 + 62 * sc)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(70 * sc)}" text-anchor="middle" fill="${o.subCol ?? "#f4f4f0"}">${o.sub}</text>`;
  return s; }
// selo do ranking: entra com mola (antecipação, overshoot) no começo de cada item e encolhe para o canto
function rankBadge(n, l, o = {}) { const u = clamp(l / 12), sp = 1 - Math.exp(-6 * u) * Math.cos(9 * u), big = o.stay ? 1 : 1 - BZ.io(clamp((l - 22) / 10));
  const x = 540 + (180 - 540) * (1 - big), y = 900 + (1660 - 900) * (1 - big), sc = (0.5 + 0.5 * sp) * (0.5 + 0.5 * big) * (l < 3 ? 0.92 : 1), col = n === 1 ? "#ff3b3b" : "#b8f135";
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(sc * 2.1)})"><circle r="120" fill="#0b0d14" fill-opacity="0.85" stroke="${col}" stroke-width="10"/>` +
    `<text x="4" y="52" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="#000" fill-opacity="0.5">#${n}</text><text y="46" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="150" text-anchor="middle" fill="${col}">#${n}</text></g>`; }
const tag = (t, l, x = 540, y = 700, col = "#f4f4f0", fs = 62) => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * fs * 0.55;
  return `<g transform="translate(${x} ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${f2(-w / 2)}" y="-58" width="${f2(w)}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${fs}" text-anchor="middle" fill="${col}">${t}</text></g>`; };
const flash = (k, a = 0.5, col = "#ffd06a") => (k >= 0 && k < 14 ? `<rect width="1080" height="1920" fill="${col}" fill-opacity="${f2(a * (k < 6 ? k / 6 : 1 - (k - 6) / 8))}"/>` : "");
function miniGoal(x, y, s, bulge = 0) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-330" width="14" height="330" fill="#f4f4f0"/><rect x="-8" y="-330" width="250" height="14" fill="#f4f4f0"/>` +
  Array.from({ length: 10 }, (_, i) => `<path d="M${4 + i * 24},-318 L${f2(4 + i * 24 + bulge * Math.sin(i))},0" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + Array.from({ length: 10 }, (_, i) => `<path d="M0,${-300 + i * 32} L240,${-290 + i * 30}" stroke="#f4f4f0" stroke-width="1.5" stroke-opacity="0.6"/>`).join("") + `</g>`; }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join(""); return s; }
const arena = (l, cols, o = {}) => stadium(l, { cols, sky: ["#05070f", "#141a30"], night: true, standCol: "#0b0d14", y0: o.y0 ?? 300, h: o.h ?? 640, jump: o.jump ?? 0.5 }) + pitch((o.y0 ?? 300) + (o.h ?? 640));
function clock(cx, cy, R, min, sec, o = {}) { const t = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `<rect x="${f2(cx - R * 2.3)}" y="${f2(cy - R * 0.75)}" width="${f2(R * 4.6)}" height="${f2(R * 1.5)}" rx="${f2(R * 0.2)}" fill="#0b0d12" stroke="${o.stroke ?? "#2a2f3a"}" stroke-width="${f2(R * 0.08)}"/><text x="${cx}" y="${f2(cy + R * 0.42)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(R * 1.25)}" text-anchor="middle" fill="${o.col ?? "#ff4a3a"}">${t}</text>`; }

// legenda por frase, no tempo da fala (a frase "Number five. 2004." não vira legenda: o selo #5 e a placa já mostram)
const CAPS = [["CHAMPIONS MILAN WIN THE FIRST LEG 4–1.", 6, 5.26, 7.62], ["THEN DEPORTIVO SCORE FOUR.", 3, 7.72, 9.4], ["MILAN ARE OUT.", 2, 9.48, 10.3],
  ["BAYERN LEAD IN STOPPAGE TIME.", 3, 12.7, 14.02], ["TWO CORNERS LATER, UNITED ARE CHAMPIONS.", 4, 14.1, 16.28],
  ["LIVERPOOL LOSE 3–0 IN BARCELONA.", 2, 17.71, 19.96], ["THEY SCORE FOUR.", 2, 20.06, 20.92], ["THE LAST FROM A CORNER NOBODY WAS WATCHING.", 5, 20.99, 23.22],
  ["MILAN LEAD 3–0 AT HALF-TIME.", 2, 25.21, 27.1], ["LIVERPOOL SCORE THREE IN SIX MINUTES…", 3, 27.21, 29.3], ["AND WIN ON PENALTIES.", 3, 29.35, 30.32],
  ["BARCELONA LOST 4–0 IN PARIS.", 2, 32.25, 34.24], ["NO TEAM HAD EVER TURNED THAT AROUND IN THE CHAMPIONS LEAGUE.", 8, 34.33, 36.96],
  ["88TH MINUTE: THEY NEED THREE GOALS.", 3, 37.04, 38.6], ["THE LAST ONE IN THE 95TH MINUTE.", 5, 39.39, 41.02]];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (const [t, hl, a0, b0] of CAPS) { const a = q(a0) - 2, b = q(b0);
    if (f >= a && f < b) return text(t, hl, f - a, { size: 76, x: 120, y: 340, maxW: 840, style: "blur", stagger: 1, out: b - a - 5 }); }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="520" fill="url(#bandT)"/>`;
const SHADOW = `<filter id="tsh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.75"/></filter>`;
function title(lines, o = {}) { if (process.env.FM_NOTEXT) return ""; return textBlock(lines, { x: o.x ?? 120, y: o.y ?? 330, size: o.size ?? 120, f: o.f ?? 200, style: o.style ?? "blur", key: o.key ?? 0, maxW: 900, stagger: 1 }); }
const HOOKT = [[["WAIT", false], ["FOR", false], ["#1", true]], [["GREATEST", false], ["COMEBACKS", false]]];

// um herói de perto (gancho e pergunta): punho(s) subindo, push-in, o 0–3 desfocado atrás
function heroShot(i, k, l, back) { const push = 1.02 + 0.05 * BZ.out(clamp(k / 16)), H = HEROES()[i];
  const fc = [{ mouth: "shout", brow: 1.0 }, { mouth: "shout", brow: 0.9, eyes: "happy" }, { mouth: "grin", brow: 0.9 }][i];
  const arms = { armL: [lerp(40, 165, BZ.out(clamp(k / 8))), 18], armR: [i === 1 ? lerp(40, 165, BZ.out(clamp(k / 8))) : 6, i === 1 ? 18 : -100] };
  const c = camBlock(k, 18, [{ s0: push, s1: push + 0.02 }], 540, 1100);
  return c.open + back + face(H, fc, l, { s: 4.0, hy: 860 + 8 * Math.sin(l * 0.35), arms }) + c.close + SHADE(700, 0.5); }
// ---------- 0 · gancho = capa: Neymar (0 s) → Gerrard (no nome dele) → Origi → os três juntos sobre o placar 0–3 (no "only one") ----------
const HEROES = () => [C.ney, C.ger, C.ori];
function shHook(l, len, o = {}) { const end = !!o.end, kG = end ? 0 : q(M.ger) - D0, kO = end ? 0 : q(M.ori) - D0, kT = end ? 0 : q(M.only) - D0;
  let s = bg("hb", "#3a1020", "#07050c") + `<g opacity="0.5" transform="translate(540 760) scale(1.0)">` + lampBoard(0, 0, 1.6, "0-3", { col: "#ff6a4a" }) + `</g>` + dust(l);
  if (!end && l < kT) { const who_ = l < kG ? 0 : l < kO ? 1 : 2; return heroShot(who_, l - [0, kG, kO][who_], l, s); }
  // os três lado a lado (e o fim do loop): 0–3 nítido atrás
  const k = end ? l : l - kT, u = BZ.out(clamp(k / 10)), c = camBlock(k, len, [{ s0: end ? 1.06 : 1.12, s1: end ? 1.0 : 1.04 }], 540, 1150);
  s = bg("hb", "#3a1020", "#07050c") + `<g transform="translate(540 ${f2(lerp(860, 820, u))})">` + lampBoard(0, 0, 1.3, "0-3", { col: "#ff6a4a" }) + `</g>` + dust(l);
  HEROES().forEach((H, i) => { const cx = [220, 540, 860][i], up = i === 1 ? 0 : 1; s += face(H, [{ mouth: "grin", brow: 0.9 }, { mouth: "shout", brow: 0.9 }, { mouth: "grin", brow: 0.8 }][i], l + i * 7, { s: 1.85, cx, hy: 1300 + 10 * Math.sin(l * 0.3 + i), arms: { armL: [165, 18], armR: [up ? 165 : 6, up ? 18 : -100] } }); });
  return c.open + s + c.close + SHADE(700, 0.5); }

// ---------- #5 · Deportivo 2004 ----------
function shBadge(n, l, len, sub, cols) { const c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1000);
  return c.open + arena(l, cols, { y0: 520, h: 700, jump: 0.3 }) + c.close + `<rect width="1080" height="1920" fill="#05070f" fill-opacity="0.45"/>` + dust(l) + rankBadge(n, l, { stay: true }) + tag(sub, l - 8, 540, 1230, "#f4f4f0", 64) + SHADE(700, 0.5); }
function sh5b(l, len) { // Milan, campeão europeu, vence a ida por 4–1 (placar acende lâmpada por lâmpada)
  const c = cam2(l, len, 30, { s0: 1.0, s1: 1.05 }, { s0: 1.18, s1: 1.24, x0: 60, x1: 60 }, 540, 1100);
  let s = bg("b5", "#3a0a12", "#0a0204") + `<g transform="translate(540 820)">` + lampBoard(0, 0, 1.05, "4-1", { lit: clamp(l / 18), sub: "1ST LEG" }) + `</g>`;
  s += face(C.mil, { mouth: "grin", brow: 0.7 }, l, { s: 3.0, hy: 1220, cx: 540, arms: { armL: [150, 30], armR: [6, -100] } }) + dust(l);
  return c.open + s + c.close + SHADE(560, 0.4); }
function sh5c(l, len) { // a volta: Deportivo faz quatro; placar 0–4 lâmpada por lâmpada; torcida de branco e azul pulando
  const goals = [4, 12, 20, 28], g = goals.filter((x) => l >= x).length, c = camBlock(l, len, [{ s0: 1.04, s1: 1.12 }], 540, 900);
  let s = stadium(l, { cols: ["#2a62d0", "#1f4fa8", "#f6f6f2", "#3a7ae8", "#16181a"], sky: ["#06102e", "#14245a"], night: true, standCol: "#0b0d14", y0: 900, h: 1020, jump: 0.4 + 0.6 * clamp(g / 4) });
  s += `<g transform="translate(540 600)">` + lampBoard(0, 0, 1.05, `${g}-0`, { col: "#9cc8ff", sub: "RETURN" }) + `</g>`;
  for (const x of goals) s += flash(l - x, 0.18);
  return c.open + s + c.close + SHADE(500, 0.3); }
function sh5d(l, len) { // Milan fora: o mesmo jogador, cabisbaixo; a luz cai
  const c = camBlock(l, len, [{ s0: 1.1, s1: 1.16, y0: 0, y1: 20 }], 540, 1100), dim = clamp(l / 16);
  return c.open + bg("b5d", "#2a0a10", "#050102") + `<g transform="translate(540 820)" opacity="${f2(1 - 0.6 * dim)}">` + lampBoard(0, 0, 1.05, "4-0", { col: "#9cc8ff", sub: "FULL TIME" }) + `</g>` +
    face(C.mil, { mouth: "sad", brow: -0.8, look: [0, 10] }, l, { s: 3.0, hy: 1220 + 20 * dim, rot: -4 }) + c.close + `<rect width="1080" height="1920" fill="#000" fill-opacity="${f2(0.35 * dim)}"/>` + SHADE(560, 0.4); }

// ---------- #4 · 1999: selo, o placar 0–1 nos acréscimos; os dois escanteios vêm do vídeo publicado ----------
function sh4b(l, len) { const c = cam2(l, len, 20, { s0: 1.0, s1: 1.04 }, { s0: 1.16, s1: 1.22, y0: -120, y1: -140 }, 540, 900);
  const sec = Math.floor(l * 2.5) % 60, s = arena(l, ["#c8102e", "#f4f4f0", "#16181a", "#c8102e"], { y0: 900, h: 700, jump: 0.15 }) + `<g transform="translate(540 820)">` + lampBoard(0, 0, 1.05, "0-1", { col: "#ffd86a" }) + `</g>` + clock(540, 1000, 70, 90 + Math.floor(l / 30), sec, { col: "#ff4a3a" });
  return c.open + s + c.close + tag("STOPPAGE TIME", l - 4, 540, 1230, "#f4f4f0", 58) + SHADE(560, 0.4); }

// ---------- #3 · Liverpool 2019 ----------
function sh3b(l, len) { // 3–0 em Barcelona: Origi cabisbaixo, placar atrás
  const c = cam2(l, len, 30, { s0: 1.0, s1: 1.05 }, { s0: 1.2, s1: 1.26, x0: -40, x1: -50 }, 540, 1100);
  return c.open + bg("b3", "#3a0e14", "#08020a") + `<g transform="translate(540 820)">` + lampBoard(0, 0, 1.05, "3-0", { lit: clamp(l / 16), sub: "BARCELONA" }) + `</g>` +
    face(C.ori, { mouth: "press", brow: -0.6, look: [0, 8] }, l, { s: 3.0, hy: 1220 + 6 * Math.sin(l * 0.2), rot: -3 }) + dust(l) + c.close + SHADE(560, 0.4); }
function sh3c(l, len) { // "They score four": o banco com dois lugares vazios e o placar virando 0→4
  const g = [2, 7, 12, 17].filter((x) => l >= x).length, c = camBlock(l, len, [{ s0: 1.06, s1: 1.14 }], 540, 1200);
  let s = bg("b3c", "#5a0a14", "#14020a") + `<g transform="translate(540 780)">` + lampBoard(0, 0, 0.95, `${g}-0`, { col: "#ff6a4a", sub: "ANFIELD" }) + `</g>`;
  s += `<rect x="60" y="1340" width="960" height="40" rx="12" fill="#6a1a22"/><rect x="60" y="1380" width="960" height="320" fill="#3a0c14"/>`;
  [140, 330, 520, 710, 900].forEach((x, i) => { const empty = i === 1 || i === 3; s += `<rect x="${x - 80}" y="1160" width="160" height="200" rx="20" fill="${empty ? "#e0262e" : "#8a1820"}"/>`;
    if (empty) s += `<text x="${x}" y="1280" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#f4f4f0" fill-opacity="0.85">${i === 1 ? "11" : "9"}</text>`;
    else s += `<circle cx="${x}" cy="${f2(1110 - 18 * Math.max(0, Math.sin(l * 0.6 + i)))}" r="58" fill="#2a1a14"/>`; });
  for (const x of [2, 7, 12, 17]) s += flash(l - x, 0.15);
  return c.open + s + c.close + tag("NO SALAH · NO FIRMINO", l - 2, 540, 1085, "#f4f4f0", 52) + SHADE(500, 0.35); }
function sh3d(l, len) { // o lateral finge que se afasta da bola (close), olha para trás
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, x0: 0, x1: -40 }], 540, 1100), turn = l > len * 0.55;
  return c.open + arena(l, ["#c8202a", "#f4f4f0", "#16181a", "#c8202a"], { y0: 380, h: 560 }) + face(C.lat, { mouth: turn ? "smile" : "press", brow: turn ? 0.4 : 0, look: turn ? [-14, 0] : [10, 0] }, l, { s: 3.2, hy: 1020, rot: turn ? -8 : 4 }) +
    bola(860, 1760, 70, { ground: 1830 }) + c.close + SHADE(560, 0.4); }
function sh3e(l, len) { // escanteio rápido: os zagueiros de costas, a bola passa, gol
  const kK = 6, kG = kK + 16, c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1200);
  let s = arena(l, ["#c8202a", "#f4f4f0", "#16181a", "#c8202a"], { y0: 300, h: 600, jump: l > kG ? 1 : 0.2 }) + miniGoal(840, 1380, 1.2, l > kG ? 14 * Math.exp(-(l - kG) / 10) : 0);
  [[300, 1640], [520, 1620], [700, 1660]].forEach(([x, y], i) => { s += whoV("back", { armL: [10, 5], armR: [10, 5], headRot: -10 }, C.zag, x, y + 20, 0.62); });
  s += whoV("side", l >= kK && l < kK + 6 ? PZ({ ...REST, lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : PZ({ ...REST, upN: 20, foreN: -30, upF: -20, foreF: -30 }), C.lat, 90, 1520, 0.55);
  const t = clamp((l - kK) / (kG - kK)), bx = l < kK ? 150 : lerp(150, 940, t), by = l < kK ? 1500 : lerp(1500, 1260, t) - 160 * Math.sin(Math.PI * t);
  s += bola(bx, by, 26, { ground: 1500, ang: l * 20 }) + (l < kK ? `` : "");
  s += flash(l - kG, 0.45) + (l >= kG ? confetti(l - kG, ["#c8202a", "#f4f4f0"], 31, 60) : "");
  return c.open + s + c.close + (l >= kG ? tag("4–0", l - kG, 540, 760, "#b8f135", 90) : tag("NOBODY WATCHING", l, 540, 760, "#f4f4f0", 56)) + SHADE(560, 0.4); }

// ---------- #2 · Istambul 2005 ----------
function sh2b(l, len) { // 3–0 no intervalo: o vestiário calado, Gerrard de cabeça baixa
  const c = cam2(l, len, 24, { s0: 1.0, s1: 1.04 }, { s0: 1.2, s1: 1.25, x0: 40, x1: 30 }, 540, 1100);
  let s = `<rect width="1080" height="1920" fill="#2a2e36"/>` + Array.from({ length: 6 }, (_, i) => `<rect x="${i * 190 - 30}" y="300" width="170" height="900" rx="10" fill="#3a404a" stroke="#1a1e24" stroke-width="8"/>`).join("") + `<rect y="1200" width="1080" height="720" fill="#1e2228"/>`;
  s += `<g transform="translate(540 800)">` + lampBoard(0, 0, 0.95, "3-0", { col: "#ffd86a", sub: "HALF-TIME" }) + `</g>`;
  s += face(C.ger, { mouth: "press", brow: -0.7, look: [0, 12] }, l, { s: 3.0, hy: 1220 + 4 * Math.sin(l * 0.15), rot: -5 });
  return c.open + s + c.close + `<rect width="1080" height="1920" fill="#05070f" fill-opacity="0.25"/>` + SHADE(560, 0.4); }
function sh2c(l, len) { // três gols em seis minutos: o relógio acelera (54'→60'), o placar 3–1, 3–2, 3–3
  const goals = [q(27.7) - K.s2c, q(28.3) - K.s2c, q(28.85) - K.s2c], g = goals.filter((x) => l >= x).length, mm = 54 + Math.min(6, Math.floor(l / (len / 6.2)));
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1000), kL = l - (goals[g - 1] ?? -99);
  let s = arena(l, ["#c8202a", "#e0262e", "#16181a", "#c8102e", "#f4f4f0"], { y0: 960, h: 700, jump: 0.3 + 0.3 * g });
  s += `<g transform="translate(540 820)">` + lampBoard(0, 0, 1.05, `3-${g}`, { col: "#ffd86a" }) + `</g>` + clock(540, 1000, 70, mm, (l * 13) % 60, { col: "#ff4a3a" });
  if (g > 0) s += face(C.ger, { mouth: "shout", brow: 1 }, l, { s: 2.2, hy: 1260 - 30 * BZ.out(clamp(kL / 8)), arms: { armL: [165, 18], armR: [165, 18] } });
  for (const x of goals) s += flash(l - x, 0.35);
  return c.open + s + c.close + SHADE(560, 0.4); }
function sh2d(l, len) { // pênaltis: o goleiro voa e defende a última cobrança
  const kD = 6, u = clamp((l - kD) / 8), c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 1200);
  let s = arena(l, ["#c8202a", "#f4f4f0", "#16181a"], { y0: 300, h: 560, jump: l > kD + 8 ? 1 : 0.2 }) + `<rect x="140" y="980" width="800" height="16" fill="#f4f4f0"/><rect x="140" y="980" width="16" height="520" fill="#f4f4f0"/><rect x="924" y="980" width="16" height="520" fill="#f4f4f0"/>`;
  s += Array.from({ length: 12 }, (_, i) => `<path d="M${160 + i * 66},996 L${160 + i * 66},1500" stroke="#f4f4f0" stroke-opacity="0.25" stroke-width="3"/>`).join("");
  const gx = 580, gy = 1500, px = gx, py = gy - 300, rot = -62 * BZ.out(u), dx = -90 * BZ.out(u), dy = -60 * Math.sin(Math.PI * Math.min(1, u * 1.1));
  s += `<g transform="translate(${f2(dx)} ${f2(dy)}) rotate(${f2(rot)} ${px} ${py})">` + whoV("front", { armL: [lerp(30, 175, u), 6], armR: [lerp(30, 150, u), 10], handL: "open", handR: "open", face: { mouth: "o", brow: 0.8 } }, C.gk, gx, gy, 0.6) + `</g>`;
  const tb = clamp((l - kD) / 6), bx = lerp(560, 250, tb), by = lerp(1760, 960, tb), rb = l > kD + 6 ? (l - kD - 6) * 14 : 0;
  s += bola(bx - rb * 0.5, by + rb * 0.7, 30, { ground: 1520, ang: l * 25 });
  s += flash(l - kD - 6, 0.35) + (l > kD + 6 ? confetti(l - kD - 6, ["#c8202a", "#f4f4f0"], 77, 70) : "");
  return c.open + s + c.close + (l > kD + 6 ? tag("SAVED", l - kD - 6, 540, 760, "#b8f135", 80) : "") + SHADE(560, 0.4); }

// ---------- silêncio · #1 acende em vermelho ----------
function shDark(l, len) { const u = clamp((l - 2) / 10); return `<rect width="1080" height="1920" fill="#040406"/>` + `<g opacity="${f2(u)}">` + `<circle cx="540" cy="980" r="${f2(300 + 40 * u)}" fill="#ff3b3b" fill-opacity="${f2(0.12 * u)}"/>` +
  `<text x="540" y="1120" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="420" text-anchor="middle" fill="#ff3b3b" fill-opacity="${f2(0.4 + 0.6 * u)}">#1</text></g>` + dust(l, 12, "#ffb0a0"); }

// ---------- #1 · Barcelona 2017 ----------
function sh1b(l, len) { // 4–0 em Paris: Neymar sério, placar atrás
  const c = cam2(l, len, 26, { s0: 1.0, s1: 1.05 }, { s0: 1.2, s1: 1.26, x0: 40, x1: 50 }, 540, 1100);
  return c.open + bg("b1", "#0e1a40", "#02040c") + `<g transform="translate(540 820)">` + lampBoard(0, 0, 1.05, "4-0", { lit: clamp(l / 16), col: "#ffd86a", sub: "PARIS" }) + `</g>` +
    face(C.ney, { mouth: "press", brow: -0.6, look: [0, 6] }, l, { s: 3.0, hy: 1220 + 6 * Math.sin(l * 0.2) }) + dust(l) + c.close + SHADE(560, 0.4); }
function sh1c(l, len) { // ninguém tinha virado: os placares de 4–0 de quem tentou, cada um carimbado com um X
  const c = cam2(l, len, 30, { s0: 1.0, s1: 1.04 }, { s0: 1.14, s1: 1.2, x0: 0, x1: 0, y0: -60, y1: -80 }, 540, 1100);
  let s = bg("b1c", "#141a30", "#03040a");
  [[300, 800], [780, 800], [300, 1080], [780, 1080]].forEach(([x, y], i) => { const k = l - (4 + i * 9), u = BZ.out(clamp(k / 6));
    s += `<g transform="translate(${x} ${y})">` + lampBoard(0, 0, 0.55, "4-0", { col: "#ffd86a" }) + `</g>`;
    if (k >= 0) s += `<g transform="translate(${x} ${y}) scale(${f2(1.6 - 0.6 * u)})" opacity="${f2(u)}"><path d="M-150,-110 L150,110 M150,-110 L-150,110" stroke="#ff3b3b" stroke-width="34" stroke-linecap="round"/></g>`; });
  return c.open + s + dust(l) + c.close + tag("NEVER DONE", l - 36, 540, 1235, "#ff6a5a", 64) + SHADE(560, 0.4); }
function sh1d(l, len) { // 88': o relógio gigante (zoom), o placar do jogo 3–1, faltam três
  const c = camBlock(l, len, [{ s0: 1.0, s1: 1.18 }], 540, 900), sec = Math.min(59, Math.floor(l * 1.6));
  let s = arena(l, ["#1f4fa8", "#a3123a", "#f2c200", "#16181a"], { y0: 1000, h: 700, jump: 0.25 }) + clock(540, 820, 150, 88, sec, { col: "#ff4a3a", stroke: "#ff4a3a" });
  s += `<g transform="translate(540 1050)">` + lampBoard(0, 0, 0.75, "3-1", { col: "#ffd86a" }) + `</g>`;
  return c.open + s + c.close + tag("NEED 3", l - (q(M.need) - K.s1d), 540, 1235, "#b8f135", 80) + SHADE(560, 0.4); }
function sh1e(l, len) { // dois gols rápidos (88' e 91'): placar 4–1, 5–1, Neymar comemora
  const goals = [3, 12], g = goals.filter((x) => l >= x).length, c = camBlock(l, len, [{ s0: 1.02, s1: 1.1 }], 540, 1100), kL = l - (goals[g - 1] ?? -99);
  let s = bg("b1e", "#1a3a9a", "#06104a") + `<g transform="translate(540 800)">` + lampBoard(0, 0, 1.0, `${3 + g}-1`, { col: "#ffd86a", sub: g === 1 ? "88'" : g === 2 ? "91'" : "" }) + `</g>`;
  s += face(C.ney, { mouth: g ? "shout" : "press", brow: g ? 1 : 0 }, l, { s: 3.0, hy: 1230 - 24 * BZ.out(clamp(kL / 8)), arms: g ? { armL: [165, 18], armR: [165, 18] } : undefined });
  for (const x of goals) s += flash(l - x, 0.35);
  return c.open + s + c.close + SHADE(560, 0.4); }
function sh1f(l, len, kG) { // 95': o relógio, a corrida, o 6–1; freeze no gol
  const frz = l >= kG && l < kG + FRZ, lf = frz ? kG : l >= kG + FRZ ? l - FRZ : l;
  const c = camBlock(lf, len - FRZ, [{ s0: 1.0, s1: 1.12 }], 540, 1100);
  let s = arena(lf, ["#1f4fa8", "#a3123a", "#f2c200", "#16181a"], { y0: 340, h: 600, jump: lf >= kG ? 1 : 0.4 }) + miniGoal(780, 1480, 1.15, lf >= kG ? 16 * Math.exp(-(lf - kG) / 10) : 0);
  s += clock(540, 1120, 80, 95, Math.min(59, Math.floor(lf * 0.9) + 2), { col: "#ff4a3a" });
  const t = clamp((lf - (kG - 10)) / 10), bx = lerp(260, 900, t), by = lerp(1640, 1360, t) - 80 * Math.sin(Math.PI * t);
  s += whoV("side", lf >= kG - 12 && lf < kG - 4 ? PZ({ ...REST, lean: -6, footN: [X0 + 150, 1450], footF: [X0 - 30, 1536], upN: 30, foreN: -20, upF: -30, foreF: -40 }) : runPose((2 * Math.PI * lf) / 10, X0, { lean: 12 }), C.bar, 200 + Math.min(lf, kG - 10) * 5, 1700, 0.62);
  s += bola(lf < kG - 10 ? 300 + lf * 5 : bx, lf < kG - 10 ? 1650 : by, 26, { ground: 1660, ang: lf * 18 });
  s += flash(lf - kG, 0.5) + (lf >= kG ? confetti(lf - kG, ["#1f4fa8", "#a3123a", "#f2c200"], 95, 90) : "");
  return c.open + s + c.close + (lf >= kG ? `<g transform="translate(540 720)">` + lampBoard(0, 0, 1.15, "6-1", { col: "#ffd86a", sub: "95'" }) + `</g>` : "") + SHADE(560, 0.4); }

// ---------- pergunta: volta aos três rostos sobre o 0–3 (loop) ----------
const ENDT = [[["AGREE", false], ["WITH", false], ["#1?", true]]];
const ENDT2 = [[["BARÇA", false], ["OR", false], ["ISTANBUL?", true]]];

const COL5 = ["#f6f6f2", "#1f4fa8", "#16181a", "#f6f6f2"], COL3 = ["#c8202a", "#f4f4f0", "#16181a"], COL1 = ["#1f4fa8", "#a3123a", "#f2c200", "#16181a"];
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "", cap = true;
  if (f < K.s5) { sc = shHook(f, K.s5); tx = title(HOOKT, { size: 120, y: 330 }); cap = false; }
  else if (f < K.s5b) sc = shBadge(5, f - K.s5, K.s5b - K.s5, "DEPORTIVO · 2004", COL5);
  else if (f < K.s5c) sc = sh5b(f - K.s5b, K.s5c - K.s5b);
  else if (f < K.s5d) sc = sh5c(f - K.s5c, K.s5d - K.s5c);
  else if (f < K.s4) sc = sh5d(f - K.s5d, K.s4 - K.s5d);
  else if (f < K.s4b) sc = shBadge(4, f - K.s4, K.s4b - K.s4, "1999 · FINAL", ["#c8102e", "#f4f4f0", "#16181a"]);
  else if (f < K.s4c) sc = sh4b(f - K.s4b, K.s4c - K.s4b);
  else if (f < K.s3) sc = `<rect width="1080" height="1920" fill="#000"/>`;   // os dois escanteios de 1999 entram por cima no montar.py
  else if (f < K.s3b) sc = shBadge(3, f - K.s3, K.s3b - K.s3, "LIVERPOOL · 2019", COL3);
  else if (f < K.s3c) sc = sh3b(f - K.s3b, K.s3c - K.s3b);
  else if (f < K.s3d) sc = sh3c(f - K.s3c, K.s3d - K.s3c);
  else if (f < K.s3e) sc = sh3d(f - K.s3d, K.s3e - K.s3d);
  else if (f < K.s2) sc = sh3e(f - K.s3e, K.s2 - K.s3e);
  else if (f < K.s2b) sc = shBadge(2, f - K.s2, K.s2b - K.s2, "ISTANBUL · 2005", COL3);
  else if (f < K.s2c) sc = sh2b(f - K.s2b, K.s2c - K.s2b);
  else if (f < K.s2d) sc = sh2c(f - K.s2c, K.s2d - K.s2c);
  else if (f < K.dark) sc = sh2d(f - K.s2d, K.dark - K.s2d);
  else if (f < K.s1) { sc = shDark(f - K.dark, K.s1 - K.dark); cap = false; }
  else if (f < K.s1b) sc = shBadge(1, f - K.s1, K.s1b - K.s1, "BARCELONA · 2017", COL1);
  else if (f < K.s1c) sc = sh1b(f - K.s1b, K.s1c - K.s1b);
  else if (f < K.s1d) sc = sh1c(f - K.s1c, K.s1d - K.s1c);
  else if (f < K.s1e) sc = sh1d(f - K.s1d, K.s1e - K.s1d);
  else if (f < K.s1f) sc = sh1e(f - K.s1e, K.s1f - K.s1e);
  else if (f < K.qn) sc = sh1f(f - K.s1f, K.qn - K.s1f, kG3 - K.s1f);
  else { const l = f - K.qn, kB = q(M.qbar) - K.qn - 2, kI = q(M.qor) - K.qn - 2; cap = false;
    const back = bg("hb", "#3a1020", "#07050c") + `<g opacity="0.5" transform="translate(540 760)">` + lampBoard(0, 0, 1.6, "0-3", { col: "#ff6a4a" }) + `</g>` + dust(l);
    sc = l < kB ? shHook(l, kB, { end: true }) : l < kI ? heroShot(0, l - kB, l, back) : heroShot(1, l - kI, l, back);   // "Barça" = Neymar · "Istanbul" = Gerrard
    tx = l < kB ? title(ENDT, { size: 120, y: 330, f: l, key: 5 }) : title(ENDT2, { size: 110, y: 330, f: l - kB, key: 6 }); }
  if (cap && f >= K.s5) { if (!process.env.FM_NOTEXT && (f < K.s4c || f >= K.s3)) sc += TOPB; tx += caption(f); }
  if (f < K.s4c || f >= K.s3) sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.10"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(`<defs>${SHADOW}</defs>` + tx);
  return svgFrame(sc + tx);
}
