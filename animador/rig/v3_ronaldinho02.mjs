// Football Mythos · #10 "Ronaldinho vs Seaman: Did He Really Mean It?" — PRINCIPAL (megastar + debate, ~36 s, loop)
// Quartas da Copa 2002, Shizuoka (21/06/2002, 15h30 locais, sol forte). Brasil (de AZUL, Ronaldinho com a 11) × Inglaterra (branco), 1–1.
// Aos 50', falta de longe, aberta pela direita; o goleiro inglês adiantado esperando o cruzamento; a bola encobre e entra sob o travessão: 2–1.
// Aos 57' Ronaldinho é expulso; a Inglaterra não empata. O goleiro deixa o campo chorando.
// Citações exatas (FIFA, 2017): Ronaldinho "When I hit the ball I wanted to shoot for goal" × Beckham "The goal was a fluke."
// v1 (14/12, animador-lote3) nos critérios v2.1. Sem escudos; o goleiro inglês sem nome nas costas.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, runPose, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["The whole stadium expected a cross.", "World Cup quarter-final, 2002. Brazil against England. 1–1.", "A free kick out near the right touchline. Everyone runs into the box.",
  "England's keeper steps off his line. He's sure it's a cross.", "Ronaldinho hits it.", "It loops... over the keeper... and drops in.",
  "Minutes later, Ronaldinho is sent off. England still can't score.", "England's keeper leaves the pitch in tears.",
  "Ronaldinho says he wanted to shoot for goal. Beckham called it a fluke.", "Cross or shot?"];
// tempos provisórios (sem narração): trocados por segs.json/textos.json quando a narração chegar
export const PLAN = [[0.08, 2.4], [2.7, 6.9], [7.2, 11.5], [11.8, 15.6], [15.9, 17.3], [18.0, 22.0], [22.3, 26.3], [26.6, 29.2], [29.5, 33.9], [34.3, 35.7]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).ronaldinho02, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).ronaldinho02; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
const mid = (i, k) => SEG[i][0] + (SEG[i][1] - SEG[i][0]) * k;
// marcas dentro das falas (provisórias; medir no wav montado)
// marcas medidas no wav montado (alinhamento por palavra, 14/12): "hits" 18.66 · "over the keeper" 21.6 · "drops" 22.96 · "sent" 25.67 · "Beckham" 33.78
const T_HIT = 18.66, T_OVER = 21.6, T_IN = 23.0, T_RED = 25.67, T_FLUKE = 33.78;
export const FRZ = 18;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_IN), silence: [q(SEG[4][1]) + 1, q(SEG[4][1]) + 13] };
export const FREEZE = [];
export const HOLDS = [[q(T_HIT), q(T_HIT) + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p10_ronaldinho02");
const H = 1560 - 24 - 335;

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(1000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 7, 11, 9, 1, 6, 8, 6, 11, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 80, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- cenário: estádio japonês sob sol forte (azul × branco na arquibancada) ----------
const COLS = ["#f4f4f0", "#1f4fc0", "#f2c400", "#c8102e", "#16181a", "#f4f4f0"];
function boards(y, l) { return Array.from({ length: 7 }, (_, i) => { const c = ["#1b2a4e", "#c8102e", "#1f4fc0"][(i + Math.floor(l / 30)) % 3];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#2a6a2e"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#358038" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(1010 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#4a9a44" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
// o teto em arco do estádio (sombra na arquibancada de cima) e o sol
const roof = (y0) => `<path d="M-40,${y0 + 40} Q540,${y0 - 120} 1120,${y0 + 40} L1120,${y0 + 110} Q540,${y0 - 40} -40,${y0 + 110} Z" fill="#d8dde4"/><path d="M-40,${y0 + 110} Q540,${y0 - 40} 1120,${y0 + 110} L1120,${y0 + 200} Q540,${y0 + 60} -40,${y0 + 200} Z" fill="#0b1020" fill-opacity="0.35"/>`;
const arena = (l, o = {}) => { const y0 = o.y0 ?? 300, h = o.h ?? 600, g = o.gy ?? y0 + h + 70;
  return stadium(l, { cols: COLS, sky: ["#3c6aa8", "#9cc0e2"], night: false, standCol: "#4a4f5c", y0, h, jump: o.jump ?? 0.3 }) + roof(y0 - 60) +
    `<circle cx="${o.sunX ?? 900}" cy="${y0 - 150}" r="70" fill="#fff6c8" fill-opacity="0.85"/>` + boards(g, l) + pitch(g, o.px ?? 0) + `<rect width="1080" height="1920" fill="#0a1430" fill-opacity="0.15"/>`; };
const goalSide = (x, gy, s) => `<path d="M${x},${gy} L${x},${f2(gy - 560 * s)} L${f2(x - 150 * s)},${f2(gy - 480 * s)} L${f2(x - 170 * s)},${gy}" fill="#f4f4f0" fill-opacity="0.08" stroke="#d8d8d0" stroke-width="3"/>` +
  Array.from({ length: 7 }, (_, i) => `<path d="M${f2(x - i * 24 * s)},${f2(gy - 560 * s + i * 12 * s)} L${f2(x - i * 24 * s)},${gy}" stroke="#d8d8d0" stroke-opacity="0.35" stroke-width="2"/>`).join("") +
  `<rect x="${x - 10}" y="${f2(gy - 570 * s)}" width="20" height="${f2(570 * s)}" fill="#f4f4f0"/><rect x="${x - 10}" y="${f2(gy - 570 * s)}" width="${f2(40 * s)}" height="16" fill="#f4f4f0"/>`;
const score = (x, y, w, txt, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.34)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.34 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.15)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.1)}" text-anchor="middle" fill="#f4f4f0">${txt}</text>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.27)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.07)}" text-anchor="middle" fill="#f2c400">${sub}</text>`;
const lerp = (a, b, u) => a + (b - a) * u;

// ---------- rostos de perto (faixa branca na testa do Ronaldinho) ----------
const HB = (cx, cy, s) => `<path d="M${f2(cx - 150 * s)},${f2(cy)} C${f2(cx - 60 * s)},${f2(cy - 34 * s)} ${f2(cx + 60 * s)},${f2(cy - 34 * s)} ${f2(cx + 150 * s)},${f2(cy)} L${f2(cx + 146 * s)},${f2(cy + 26 * s)} C${f2(cx + 60 * s)},${f2(cy - 6 * s)} ${f2(cx - 60 * s)},${f2(cy - 6 * s)} ${f2(cx - 146 * s)},${f2(cy + 26 * s)} Z" fill="#f4f4f0" stroke="#0b0d14" stroke-width="${f2(6 * s)}"/>`;
const ronFace = (fc, l, o = {}) => { const s = o.s ?? 3.9, hy = o.hy ?? 930, k = s / 3.9, cx = o.cx ?? 540;
  return whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, C.ron, cx, hy + 700 * s, s, { close: true }) + HB(cx + 4 * Math.sin(l * 0.06), hy - 112 * k, 1.62 * k); };
const face = (M, fc, l, o = {}) => { const s = o.s ?? 3.9, hy = o.hy ?? 930;
  return whoV("front", { armL: [6, -100], armR: [6, -100], headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.05 + 1), face: fc }, M, o.cx ?? 540, hy + 700 * s, s, { close: true }); };
const darkBg = (l, id = "dkB") => `<radialGradient id="${id}" cx="0.5" cy="0.35" r="0.8"><stop offset="0" stop-color="#1d3a7a"/><stop offset="1" stop-color="#050a1c"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>` +
  `<g opacity="0.4">` + stadium(l, { cols: COLS, sky: ["#050a1c", "#0f1d44"], night: true, standCol: "#060c20", y0: 160, h: 520, jump: 0.3 }) + `</g><rect width="1080" height="1920" fill="#050a1c" fill-opacity="0.45"/>`;

// ---------- 0 · gancho = capa: o sorriso de perto; atrás, pequeno e desfocado, o goleiro adiantado ----------
function shHook(l, len, s0 = 1.0, s1 = 1.06) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1100);
  let s = darkBg(l) + `<filter id="blurK" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>`;
  s += `<g filter="url(#blurK)" opacity="0.8">` + goalSide(150, 1120, 0.6) + whoV("side", PZ({ ...REST, hip: [X0, H + 30], lean: 10, upN: -10, foreN: -50, upF: -5, foreF: -50, handN: "open", handF: "open", face: { mouth: "smile" } }), C.gk, 330, 1120, 0.5) + `</g>`;
  s += ronFace({ mouth: "grin", eyes: "happy", brow: 0.8 }, l, { cx: 600, hy: 1000, s: 3.6 });
  return c.open + s + dust(l, 1920, 14, "#fff6c8") + c.close + SHADE(720, 0.6); }

// ---------- 1 · quartas 2002: o placar 1–1 sob o sol, azul × branco ----------
function shStadium(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07, y0: 0, y1: -20 }], 540, 1200);
  let s = arena(l, { y0: 400, h: 560, jump: 0.2 }) + score(260, 690, 560, "BRAZIL 1–1 ENGLAND", "WORLD CUP · QUARTER-FINAL");
  const b = Math.abs(Math.sin(l * 0.2)) * 10;
  s += whoV("front", { armL: [26, 14], armR: [26, 14], handL: "fist", handR: "fist", headRot: 4, face: { mouth: "smile", brow: 0.5 } }, C.ron, 330, 2160 - b, 1.15);
  s += whoV("front", { armL: [20, 10], armR: [20, 10], headRot: -4, face: { mouth: "press", brow: -0.2 } }, C.en2, 760, 2160, 1.15);
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= 12 ? bigWord("2002 · 1–1", l - 12, "#b8f135", 1050, 150) : ""); }

// ---------- 2 · a falta perto da lateral direita; todo mundo corre para a área (para a esquerda) ----------
const GY = 1760;
function shFk(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.04, x0: 40, x1: -40 }], 540, 1400), px = -l * 2;
  let s = arena(l, { y0: 320, h: 600, jump: 0.3, px }) + `<path d="M${f2(1010 + px * 0.2)},${GY - 330} L${f2(1050 + px * 0.2)},1920" stroke="#f4f4f0" stroke-width="10" stroke-opacity="0.8"/>`;   // linha lateral
  // corredores (branco e azul) atravessando para a esquerda em profundidades diferentes
  const R = [[C.en2, 0.55, GY - 220, 0], [C.br2, 0.6, GY - 160, 9], [C.en3, 0.68, GY - 90, 4], [C.br3, 0.74, GY - 20, 13]];
  for (const [M, ps, gy, ph] of R) { const x = 1150 - ((l * (9 + ps * 4) + ph * 40) % 1500); s += whoV("side", runPose((2 * Math.PI * (l + ph)) / 11, X0, { lean: 12 }), M, x, gy, ps, { mirror: true }); }
  // Ronaldinho parado ao lado da bola, mãos na cintura, olhando o gol
  s += whoV("side", PZ({ ...REST, upN: 20, foreN: -120, upF: 20, foreF: -120, headRot: -4, face: { mouth: "smile", brow: 0.4 } }), C.ron, 900, GY + 60, 0.85, { mirror: true });
  s += bola(800, GY + 60 - 24, 32, { ground: GY + 60 });
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= 30 ? bigWord("FREE KICK", l - 30, "#f4f4f0", 1040, 150) : ""); }

// ---------- 3 · o goleiro dá dois passos à frente: tem certeza de que é cruzamento (linha pontilhada do cruzamento que ele imagina) ----------
function shKeeper(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, x0: 0, x1: 30 }], 400, 1400);
  let s = arena(l, { y0: 320, h: 600, jump: 0.2 }) + goalSide(110, GY, 0.95);
  const st = clamp((l - 8) / 30), x = lerp(230, 400, BZ.io(st)), walking = l >= 8 && l < 38;
  s += walking ? whoV("side", runPose((2 * Math.PI * (l - 8)) / 15, X0, { lean: 2 }), C.gk, x, GY, 0.9)
    : whoV("side", PZ({ ...REST, hip: [X0, H + 30], lean: 10, upN: -10, foreN: -50, upF: -5, foreF: -50, handN: "open", handF: "open", headRot: 8, face: { mouth: "smile", brow: 0.3 } }), C.gk, x, GY, 0.9);
  // o cruzamento imaginado: da direita, curvando para a pequena área
  const u = clamp((l - 40) / 30); if (u > 0) for (let i = 0; i < 18; i++) { const k = i / 17; if (k > u) break; const px = lerp(1100, 520, k), py = lerp(GY - 300, GY - 520, k) - 260 * Math.sin(Math.PI * k);
    s += `<circle cx="${f2(px)}" cy="${f2(py)}" r="9" fill="#f4f4f0" fill-opacity="0.55"/>`; }
  for (let i = 0; i < 3; i++) { const p = ((l + i * 6) % 18) / 18; if (l > 10 && l < 40) s += `<ellipse cx="${f2(x - 30)}" cy="${GY + 4}" rx="${f2(20 + 30 * p)}" ry="${f2(4 + 4 * p)}" fill="none" stroke="#fff" stroke-opacity="${f2(0.3 * (1 - p))}" stroke-width="3"/>`; }
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= 44 ? bigWord("CROSS?", l - 44, "#f4f4f0", 1000, 150) : ""); }

// ---------- 4 · o chute: corridinha e o toque; freeze de 18 quadros no contato ----------
function shHit(l, len, kH) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.14, x0: 0, x1: 30 }], 620, 1500);
  const frz = l >= kH && l < kH + FRZ, lf = frz ? kH : l >= kH + FRZ ? l - FRZ : l;
  let s = arena(l, { y0: 320, h: 600, jump: 0.1, sunX: 200 });
  s += `<g opacity="0.7">` + goalSide(90, 1330, 0.35) + whoV("side", PZ({ ...REST, hip: [X0, H + 30], lean: 10, upN: -10, foreN: -50, upF: -5, foreF: -50, handN: "open", handF: "open" }), C.gk, 210, 1330, 0.32) + `</g>`;
  const bx0 = 560, run = clamp((lf - (kH - 22)) / 22), rx = lerp(900, bx0 + 150, BZ.io(run));
  const kick = lf >= kH - 4 && lf < kH + 8, touch = lf >= kH - 1 && lf <= kH;
  s += touch ? whoV("side", PZ({ ...REST, lean: -6, footN: [X0 + 140, 1512], footF: [X0 - 40, 1536], upN: 40, foreN: -20, upF: -50, foreF: -40, headRot: 16, face: { mouth: "press", brow: -0.4 } }), C.ron, rx, GY + 60, 1.05, { mirror: true })
    : kick ? whoV("side", PZ({ ...REST, lean: -8, footN: [X0 + 170, 1420], footF: [X0 - 30, 1536], upN: 40, foreN: -20, upF: -50, foreF: -40, headRot: 10, face: { mouth: "press", brow: -0.4 } }), C.ron, rx, GY + 60, 1.05, { mirror: true })
    : lf < kH ? (run > 0 ? whoV("side", runPose((2 * Math.PI * lf) / 10, X0, { lean: 10 }), C.ron, rx, GY + 60, 1.05, { mirror: true }) : whoV("side", PZ({ ...REST, headRot: -6, face: { mouth: "smile", brow: 0.3 } }), C.ron, rx, GY + 60, 1.05, { mirror: true }))
    : whoV("side", PZ({ ...REST, lean: 4, footN: [X0 + 60, 1500], headRot: 14, face: { mouth: "o", brow: 0.6 } }), C.ron, rx, GY + 60, 1.05, { mirror: true });
  const after = Math.max(0, lf - kH), bk = clamp(after / 14);
  const bx = bx0 - 500 * bk, by = GY + 60 - 26 - 700 * Math.sin(Math.PI * bk * 0.5);
  s += bola(bx, by, 34, { ground: GY + 60, ang: -lf * 14 });
  if (frz) s += `<circle cx="${bx0}" cy="${GY + 34}" r="${f2(50 + 5 * (l - kH))}" fill="none" stroke="#fff" stroke-width="${f2(Math.max(0, 10 - (l - kH) * 0.5))}" stroke-opacity="${f2(0.6 * (1 - (l - kH) / FRZ))}"/>`;
  return c.open + s + c.close + flashRect(l >= kH && l - kH < 8 ? 0.16 * (1 - (l - kH) / 8) : 0) + SHADE(800, 0.5); }

// ---------- 5 · a bola em arco por cima do goleiro e cai sob o travessão: 2–1 ----------
function shLoop(l, len, kO, kI) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1, x0: 0, x1: 60, y0: 0, y1: 30 }], 360, 1300);
  let s = arena(l, { y0: 320, h: 600, jump: 0.15 + 0.9 * clamp((l - kI - 6) / 8) });
  const gs = 1.0, gx = 110, bar = GY - 560 * gs;
  // trajetória: entra pela direita, alto, passa sobre o goleiro em kO e cai junto ao travessão em kI
  const u = clamp(l / kI), bx = lerp(1180, gx - 50, u), by = lerp(GY - 800, bar + 50, u) - 520 * Math.sin(Math.PI * u) * (1 - 0.3 * u);
  const back = clamp((l - kO + 20) / 28), kx = lerp(380, 200, BZ.io(back));
  s += goalSide(gx, GY, gs);
  if (l < kO - 20) s += whoV("side", PZ({ ...REST, hip: [X0, H + 30], lean: 10, upN: -10, foreN: -50, upF: -5, foreF: -50, handN: "open", handF: "open", headRot: -20, face: { mouth: "smile", brow: 0.3 } }), C.gk, kx, GY, 0.9);
  else if (l < kI + 6) s += whoV("side", PZ({ ...REST, lean: -14, footN: [X0 - 60, 1536], footF: [X0 + 40, 1536], upN: -170, foreN: -10, upF: 40, foreF: -30, handN: "open", handF: "open", headRot: -35, face: { mouth: "o", brow: 0.9 } }), C.gk, kx, GY, 0.9);
  else { const fall = BZ.out(clamp((l - kI - 6) / 12)); s += `<g transform="rotate(${f2(-60 * fall)} ${f2(kx)} ${GY})">` + whoV("side", PZ({ ...REST, lean: -20, upN: -160, foreN: -20, upF: 30, foreF: -30, handN: "open", handF: "open", headRot: -20, face: { mouth: "sad", brow: -0.6 } }), C.gk, kx, GY, 0.9) + `</g>`; }
  if (l < kI + 2) s += `<circle cx="${f2(bx)}" cy="${f2(by)}" r="70" fill="#fff6c8" fill-opacity="0.25"/>` + bola(bx, by, 40, { ang: -l * 9 });
  else { const k = clamp((l - kI - 2) / 10); s += bola(gx - 70 - 30 * k, bar + 70 + 300 * k * k, 32, { ang: -l * 9 }); }
  // rastro em câmera lenta
  for (let i = 1; i < 8 && l < kI; i++) { const uu = clamp((l - i * 2) / kI); if (uu <= 0) break; const tx = lerp(1180, gx - 50, uu), ty = lerp(GY - 800, bar + 50, uu) - 520 * Math.sin(Math.PI * uu) * (1 - 0.3 * uu); s += `<circle cx="${f2(tx)}" cy="${f2(ty)}" r="${f2(12 - i)}" fill="#fff" fill-opacity="${f2(0.35 - i * 0.04)}"/>`; }
  // rede balançando
  if (l >= kI) { const w = Math.exp(-(l - kI) / 10) * Math.sin((l - kI) * 0.9) * 24; s += `<path d="M${gx - 10},${f2(bar + 20)} Q${f2(gx - 110 + w)},${f2(bar + 180)} ${f2(gx - 150)},${GY}" stroke="#fff" stroke-width="4" fill="none" stroke-opacity="0.6"/>`; }
  return c.open + s + c.close + flashRect(l >= kI && l - kI < 6 ? 0.12 * (1 - (l - kI) / 6) : 0) + SHADE(800, 0.5) + (l >= kI + 4 ? bigWord("2–1", l - kI - 4, "#b8f135", 1080, 230) : ""); }

// ---------- 6 · minutos depois: cartão vermelho; o Brasil com 10 ----------
function shRed(l, len, kR) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1400), up = BZ.out(clamp((l - kR + 10) / 8));
  let s = arena(l, { y0: 300, h: 640, jump: 0.2 }) + score(300, 680, 480, "BRAZIL 2–1 ENGLAND", "57' · 10 v 11");
  s += whoV("back", { armL: [14, 10], armR: [14, 10], headRot: 0 }, C.ron, 800, 2050 - 8 * Math.abs(Math.sin(l * 0.18)), 0.95);
  const hx = 548, hy = 1030;   // mão erguida do árbitro (aprox.)
  s += whoV("front", { armL: [14, 8], armR: [lerp(20, 168, up), lerp(10, 4, up)], handR: "fist", headRot: -6, face: { mouth: "press", brow: -0.4 } }, C.ref, 380, 2120, 1.15);
  if (up > 0.2) s += `<g transform="translate(${f2(hx)} ${f2(hy - 30 * up)}) rotate(8)" opacity="${f2(clamp((up - 0.2) / 0.3))}"><rect x="-44" y="-70" width="88" height="124" rx="10" fill="#e0261c" stroke="#5a0612" stroke-width="6"/></g>`;
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= kR ? bigWord("RED CARD", l - kR, "#e0261c", 900, 170) : ""); }

// ---------- 7 · o goleiro deixa o campo chorando (close) ----------
function shTears(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08, y0: 0, y1: 20 }], 540, 1000);
  let s = `<rect width="1080" height="1920" fill="#22304a"/><g opacity="0.55">` + arena(l, { y0: 200, h: 700, jump: 0 }) + `</g><rect width="1080" height="1920" fill="#0b1226" fill-opacity="0.5"/>`;
  s += face(C.gk, { mouth: "sad", brow: -0.9, tears: 0.5 + 0.4 * clamp(l / len), look: [0, 5], eyes: l > 30 && l < 40 ? "closed" : undefined }, l, { s: 3.7, hy: 1000 });
  return c.open + s + dust(l, 1920, 12, "#cfd8ff") + c.close + SHADE(720, 0.6); }

// ---------- 8 · tela dividida: as duas versões (citações exatas) ----------
function shQuotes(l, len, kF) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.09, y0: 0, y1: 24 }], 540, 1000), split = BZ.out(clamp(l / 10)), dl = 22 * Math.sin(l * 0.08), dr = 22 * Math.sin(l * 0.08 + 2.1);
  let s = `<clipPath id="qL"><rect x="0" y="0" width="${f2(540 * split)}" height="1920"/></clipPath><clipPath id="qR"><rect x="${f2(1080 - 540 * clamp((l - kF + 18) / 10))}" y="0" width="540" height="1920"/></clipPath>`;
  s += `<rect width="1080" height="1920" fill="#0b1226"/>`;
  s += `<g clip-path="url(#qL)"><rect width="540" height="1920" fill="#12306e"/>` + ronFace({ mouth: "grin", eyes: "happy", brow: 0.7 }, l, { cx: 270 + dl, hy: 1030 - 0.6 * dr, s: 2.3 }) + dust(l, 1920, 10, "#cfe0ff") + `</g>`;
  s += `<g clip-path="url(#qR)"><rect x="540" width="540" height="1920" fill="#3a3f4c"/>` + face(C.beck, { mouth: "press", brow: -0.4 }, l, { cx: 810 + dr, hy: 1030 - 0.6 * dl, s: 2.3 }) + dust(l + 40, 1920, 10, "#f4f4f0") + `</g>`;
  const sw = ((l * 14) % 1800) - 400; s += `<path d="M${f2(sw)},0 L${f2(sw + 260)},0 L${f2(sw - 340)},1920 L${f2(sw - 600)},1920 Z" fill="#fff" fill-opacity="0.07"/>`;   // faixa de luz varrendo os dois painéis
  s += `<rect x="535" y="0" width="10" height="1920" fill="#f4f4f0" opacity="${f2(split)}"/>`;
  return c.open + s + c.close + SHADE(720, 0.55); }
function quotesTxt(l, kF) {
  let t = l >= 6 && !process.env.FM_NOTEXT ? `<rect x="0" y="1370" width="1080" height="300" fill="#050a1c" fill-opacity="${f2(0.6 * clamp((l - 6) / 8))}"/>` : "";
  if (!process.env.FM_NOTEXT) {
    if (l >= 6) t += `<g opacity="${f2(clamp((l - 6) / 8))}"><text x="270" y="1430" font-family="Barlow Condensed" font-weight="800" font-size="46" text-anchor="middle" fill="#b8f135">RONALDINHO</text>` + text("“I WANTED TO SHOOT FOR GOAL”", 99, l - 6, { size: 64, x: 60, y: 1510, maxW: 440, style: "blur", stagger: 1 }) + `</g>`;
    if (l >= kF - 8) t += `<g opacity="${f2(clamp((l - kF + 8) / 8))}"><text x="810" y="1430" font-family="Barlow Condensed" font-weight="800" font-size="46" text-anchor="middle" fill="#b8f135">BECKHAM</text>` + text("“THE GOAL WAS A FLUKE”", 99, l - kF + 8, { size: 64, x: 600, y: 1510, maxW: 440, style: "blur", stagger: 1 }) + `</g>`;
  }
  return t; }

const HOOK = ["THE KEEPER|WAS READY", 3];
const S = { stad: q(SEG[1][0]) - 2, fk: q(SEG[2][0]) - 2, gk: q(SEG[3][0]) - 2, hit: q(SEG[4][0]) - 12, loop: q(T_HIT) + FRZ + 10, red: q(SEG[6][0]) - 2, tears: q(SEG[7][0]) - 2, quote: q(SEG[8][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.stad) { sc = shHook(f, S.stad); tx = textStatic(HOOK[0], HOOK[1], { size: 140, y: 430 }); }
  else if (f < S.fk) sc = shStadium(f - S.stad, S.fk - S.stad);
  else if (f < S.gk) sc = shFk(f - S.fk, S.gk - S.fk);
  else if (f < S.hit) sc = shKeeper(f - S.gk, S.hit - S.gk);
  else if (f < S.loop) sc = shHit(f - S.hit, S.loop - S.hit, q(T_HIT) - S.hit);
  else if (f < S.red) sc = shLoop(f - S.loop, S.red - S.loop, q(T_OVER) - S.loop, q(T_IN) - S.loop);
  else if (f < S.tears) sc = shRed(f - S.red, S.tears - S.red, q(T_RED) - S.red);
  else if (f < S.quote) sc = shTears(f - S.tears, S.quote - S.tears);
  else if (f < S.end) sc = shQuotes(f - S.quote, S.end - S.quote, q(T_FLUKE) - S.quote);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao sorriso do quadro 0 (loop)
  if (f < S.end && f >= S.stad && !(f >= S.quote)) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.quote && f < S.end) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f) + quotesTxt(f - S.quote, q(T_FLUKE) - S.quote); }
  if (f >= S.end) { const l = f - S.end; tx += text("CROSS|OR SHOT?", 2, l, { size: 130, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
