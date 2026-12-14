// Football Mythos · #81 "Higuita Didn't Use His Hands. He Did This Instead." — LEVE / história engraçada real (~22 s, loop)
// Wembley, 06/09/1995, Inglaterra 0–0 Colômbia (amistoso). Um cruzamento do meia inglês sobe e cai na direção do gol; René Higuita
// não usa as mãos: mergulha para a frente e afasta com os calcanhares, de cabeça para baixo (o "escorpião").
// O bandeirinha já tinha marcado impedimento: a narração não diz que era gol nem que foi defesa decisiva.
// Camisa do goleiro genérica (laranja/preto, sem escudo): a cor real não foi confirmada. Ingleses de branco genérico.
// v1 (14/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, darken, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, X0 } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { bola } from "./bola.mjs";

export const TXT0 = ["A goalkeeper tried this. At Wembley.", "1995. England against Colombia. Just a friendly.", "An English cross loops toward goal. An easy catch.",
  "René Higuita doesn't use his hands.", "He dives forward and kicks it away with his heels. Upside down.", "The crowd can't believe it.", "Genius or madness? Were you watching?"];
// tempos provisórios (sem narração): trocados por segs.json/textos.json quando a narração chegar
export const PLAN = [[0.08, 2.5], [2.78, 6.2], [6.48, 9.8], [10.08, 12.5], [12.9, 17.0], [17.3, 19.1], [19.6, 22.0]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).higuita, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).higuita; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas dentro das falas (provisórias; medir no wav montado)
// marcas medidas no wav montado (alinhamento por palavra, 14/12): "hands" 12.57 · "heels" 16.53 · "upside" 17.20
const L3 = SEG[3], T_HANDS = 12.57, T_HEEL = 16.53, T_UPS = 17.2, T_DIVE = T_HEEL - 1.1;
export const FRZ = 18;   // freeze de 18 quadros no toque do calcanhar
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_HEEL), silence: [q(L3[1]) + 2, q(L3[1]) + 8] };
export const FREEZE = [];
export const HOLDS = [[q(T_HEEL), q(T_HEEL) + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p81_higuita");
const H = 1560 - 24 - 335;

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(8100 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 4, 6, 2, 10, 2, 99];
function caption(f) {
  if (process.env.FM_NOTEXT) return "";
  for (let i = 1; i < SEG.length - 1; i++) {
    const a = q(SEG[i][0]) - 2, b = Math.min(q(SEG[i][1]) + 10, q(SEG[i + 1][0]) - 3);
    if (f >= a && f < b) return text(TXT[i].toUpperCase(), HL[i] ?? 99, f - a, { size: 80, x: 130, y: 362, maxW: 820, style: "blur", stagger: 1, out: b - a - 6 });
  }
  return "";
}
const TOPB = `<linearGradient id="bandT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><rect y="180" width="1080" height="460" fill="url(#bandT)"/>`;
const bigWord = (t, l, col = "#f4f4f0", y = 1130, size = 170, rot = 0) => { const u = BZ.out(clamp(l / 8)), sc = 1 + 0.12 * (1 - u);
  return `<g transform="translate(540 ${y}) rotate(${f2(rot)}) scale(${f2(sc)})" opacity="${f2(u)}"><text x="6" y="8" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="#000" fill-opacity="0.55">${t}</text><text font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${size}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- cenário: Wembley à noite (as duas torres atrás da arquibancada, refletores) ----------
const COLS = ["#f4f4f0", "#c8202a", "#14204a", "#f2c400", "#16181a", "#f4f4f0"];
const towers = (y, s = 1, op = 1) => [300, 780].map((x) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><path d="M-46,0 L-38,-300 L38,-300 L46,0 Z" fill="#c9c6bc"/><path d="M-46,0 L-38,-300 L38,-300 L46,0 Z" fill="#0b1020" fill-opacity="0.45"/>` +
  `<rect x="-52" y="-318" width="104" height="22" fill="#d8d4c8"/><path d="M-40,-318 Q0,-400 40,-318 Z" fill="#d8d4c8"/><rect x="-3" y="-430" width="6" height="50" fill="#d8d4c8"/>` +
  Array.from({ length: 6 }, (_, i) => `<rect x="-22" y="${-280 + i * 44}" width="44" height="18" fill="#0b1020" fill-opacity="0.55"/>`).join("") + `</g>`).join("");
function boards(y, l) { return Array.from({ length: 7 }, (_, i) => { const c = ["#14204a", "#c8202a", "#1c2a4a"][(i + Math.floor(l / 30)) % 3];
  return `<rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="${c}"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="70" fill="#000" fill-opacity="0.3"/><rect x="${i * 170 - 30}" y="${y - 70}" width="164" height="5" fill="#fff" fill-opacity="0.25"/>`; }).join(""); }
function pitch(y, px = 0) { let s = `<rect y="${y}" width="1080" height="${1920 - y}" fill="#245e2a"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${f2(i * 200 - 300 + px)},${y} L${f2(i * 200 - 200 + px)},${y} L${f2(i * 200 - 80 + px * 1.6)},1920 L${f2(i * 200 - 260 + px * 1.6)},1920 Z" fill="#2f7232" fill-opacity="0.55"/>`).join("");
  for (let i = 0; i < 24; i++) { const R = rng(8110 + i), yy = y + 40 + R() * (1880 - y), k = (yy - y) / (1920 - y), x = ((R() * 1080 + px * (1 + k)) % 1080 + 1080) % 1080; s += `<path d="M${f2(x)},${f2(yy)} l${f2(-4 - 6 * k)},${f2(-10 - 14 * k)} m${f2(4 + 6 * k)},${f2(10 + 14 * k)} l${f2(4 + 6 * k)},${f2(-10 - 14 * k)}" stroke="#3f8c3e" stroke-width="${f2(2 + 2 * k)}" stroke-linecap="round"/>`; }
  return s; }
const arena = (l, o = {}) => { const y0 = o.y0 ?? 360, h = o.h ?? 560, g = o.gy ?? y0 + h + 70;
  return `<linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1024"/><stop offset="1" stop-color="#22305a"/></linearGradient><rect width="1080" height="1920" fill="url(#skyW)"/>` + towers(y0 + 10, o.ts ?? 0.9, 0.9) +
    `<g>` + stadium(l, { cols: COLS, sky: ["#0a1024", "#22305a"], night: true, standCol: "#141824", y0, h, jump: o.jump ?? 0.2 }).replace(/<rect width="1080" height="1920" fill="url\(#sky2\)"\/>/, "") + `</g>` + boards(g, l) + pitch(g, o.px ?? 0); };
// gol visto de lado (trave e rede à esquerda)
const goalSide = (x, gy, s) => `<path d="M${x},${gy} L${x},${f2(gy - 560 * s)} L${f2(x - 150 * s)},${f2(gy - 480 * s)} L${f2(x - 170 * s)},${gy}" fill="#f4f4f0" fill-opacity="0.08" stroke="#d8d8d0" stroke-width="3"/>` +
  Array.from({ length: 7 }, (_, i) => `<path d="M${f2(x - i * 24 * s)},${f2(gy - 560 * s + i * 12 * s)} L${f2(x - i * 24 * s)},${gy}" stroke="#d8d8d0" stroke-opacity="0.35" stroke-width="2"/>`).join("") +
  `<rect x="${x - 10}" y="${f2(gy - 570 * s)}" width="20" height="${f2(570 * s)}" fill="#f4f4f0"/><rect x="${x - 10}" y="${f2(gy - 570 * s)}" width="${f2(40 * s)}" height="16" fill="#f4f4f0"/>`;
const score = (x, y, w, l = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${f2(w * 0.34)}" rx="8" fill="#0b0d14" stroke="#2a3048" stroke-width="8"/><rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${f2(w * 0.34 - 20)}" fill="#101a3a"/>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.15)}" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${f2(w * 0.1)}" text-anchor="middle" fill="#f4f4f0">ENGLAND 0–0 COLOMBIA</text>` +
  `<text x="${x + w / 2}" y="${f2(y + w * 0.27)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(w * 0.075)}" text-anchor="middle" fill="#f2c400">FRIENDLY</text>`;
// flashes de câmera na arquibancada
const flashes = (l, y0, y1, n = 14, k = 1) => Array.from({ length: n }, (_, i) => { const R = rng(8150 + i), p = (l + Math.floor(R() * 40)) % 40, x = R() * 1080, y = y0 + R() * (y1 - y0), a = p < 4 ? 1 - p / 4 : 0;
  return a > 0 ? `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(10 + 16 * a)}" fill="#fff" fill-opacity="${f2(0.7 * a * k)}"/>` : ""; }).join("");

// ---------- o escorpião: mistura da corrida/mergulho (u=0) até a pose de cabeça para baixo (u=1) ----------
const lerp = (a, b, u) => a + (b - a) * u;
// pose base do mergulho: corpo de bruços, mãos para o chão, calcanhares subindo por cima da cabeça
function scorpPose(u, o = {}) { const k = BZ.io(clamp(u));
  return PZ({ ...REST, lean: lerp(10, -60, k), footN: [X0 + lerp(10, -310, k), lerp(1536, H + 20, k)], footF: [X0 + lerp(-40, -285, k), lerp(1536, H + 50, k)],
    upN: lerp(-30, -40, k), foreN: lerp(-40, -10, k), upF: lerp(-20, -55, k), foreF: lerp(-40, -10, k), handN: "open", handF: "open", headRot: lerp(-6, -30, k),
    face: o.face ?? { mouth: k > 0.5 ? "o" : "press", brow: lerp(0.2, 0.8, k) } }); }
// desenha o goleiro girando em torno do quadril; rot em graus (135 = de cabeça para baixo); devolve também onde fica o calcanhar
function scorpion(x, y, s, u, o = {}) { const rot = (o.rot ?? 135) * BZ.io(clamp(u)), hx = x, hy = y - 359 * s;
  const p = scorpPose(u, o), th = (rot * Math.PI) / 180, k = BZ.io(clamp(u)), fx = lerp(10, -310, k) * s, fy = (lerp(1536, H + 20, k) - H - 24) * s;
  const heel = [hx + fx * Math.cos(th) - fy * Math.sin(th), hy + fx * Math.sin(th) + fy * Math.cos(th)];
  return { svg: `<g transform="rotate(${f2(rot)} ${f2(hx)} ${f2(hy)})">` + whoV("side", p, C.higuita, x, y, s, { shadow: false }) + `</g>`, heel }; }

// ---------- 0 · gancho = capa: o escorpião de perto, a bola nos calcanhares, estádio escuro ----------
function shHook(l, len, s0 = 1.0, s1 = 1.06) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1100);
  let s = `<radialGradient id="hkB" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stop-color="#2a3a6a"/><stop offset="1" stop-color="#050812"/></radialGradient><rect width="1080" height="1920" fill="url(#hkB)"/>`;
  s += `<g opacity="0.5">` + towers(760, 1.1, 0.6) + stadium(l, { cols: COLS, sky: ["#050812", "#141c3a"], night: true, standCol: "#0b0d14", y0: 640, h: 520, jump: 0.05 }).replace(/<rect width="1080" height="1920" fill="url\(#sky2\)"\/>/, "") + `</g><rect width="1080" height="1920" fill="#050812" fill-opacity="0.35"/>`;
  s += `<ellipse cx="520" cy="1700" rx="420" ry="40" fill="#000" fill-opacity="0.35"/>`;
  const b = 6 * Math.sin(l * 0.08), sc = scorpion(390, 1720 + b, 1.45, 1);
  s += sc.svg + bola(sc.heel[0] + 30, sc.heel[1] - 70 + b * 0.3, 64, { ang: l * 6 });
  // linhas de velocidade atrás das pernas
  s += Array.from({ length: 5 }, (_, i) => { const a = (l * 3 + i * 17) % 60; return `<path d="M${f2(sc.heel[0] - 180 - a * 3)},${f2(sc.heel[1] - 40 + i * 34)} l-120,0" stroke="#fff" stroke-opacity="${f2(0.25 * (1 - a / 60))}" stroke-width="8" stroke-linecap="round"/>`; }).join("");
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(760, 0.5); }

// ---------- 1 · Wembley 1995: o placar, as torres, Higuita na área pulando na ponta dos pés ----------
function shWembley(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07, y0: 0, y1: -24 }], 540, 1200);
  let s = arena(l, { y0: 380, h: 560, jump: 0.1 }) + flashes(l, 420, 900, 8, 0.5) + score(260, 640, 560, l);
  const hop = Math.abs(Math.sin(l * 0.22)) * 14;
  s += whoV("front", { armL: [28 + 8 * Math.sin(l * 0.22), 18], armR: [28 + 8 * Math.sin(l * 0.22 + 1), 18], handL: "open", handR: "open", headRot: 6 * Math.sin(l * 0.06), face: { mouth: "smile", brow: 0.5 } }, C.higuita, 540, 2140 - hop, 1.2);
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= 10 ? bigWord("WEMBLEY · 1995", l - 10, "#b8f135", 1010, 140) : ""); }

// ---------- 2 · o cruzamento: o meia inglês cruza da direita; a bola sobe em arco lento na direção do gol ----------
const GY = 1760;
function crossBall(k, x0, y0, x1, y1, hMax) { const u = clamp(k); return [lerp(x0, x1, u), lerp(y0, y1, u) - hMax * 4 * u * (1 - u)]; }
function shCross(l, len, kKick) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.05, x0: 20, x1: -20 }], 540, 1400);
  let s = arena(l, { y0: 320, h: 600, jump: 0.15 }) + goalSide(110, GY, 0.85);
  const kick = l >= kKick - 6 && l < kKick + 4, PS = 0.72, dx = 880;
  s += whoV("side", kick ? PZ({ ...REST, lean: 6, footN: [X0 + 150, 1440], footF: [X0 - 20, 1536], upN: 40, foreN: -20, upF: -40, foreF: -40, face: { mouth: "press", brow: -0.3 } })
    : l < kKick ? PZ({ ...REST, footN: [X0 + 40 * Math.sin(l * 0.3), 1536], face: { mouth: "press", brow: 0.2 } }) : PZ({ ...REST, headRot: -6, face: { mouth: "smile", brow: 0.4 } }), C.cruza, dx, GY, PS, { mirror: true });
  // Higuita na linha, olhando a bola subir (cabeça acompanha)
  const t = clamp((l - kKick) / (len - kKick + 30));
  s += whoV("side", PZ({ ...REST, hip: [X0, H + 30], lean: 10, upN: -10, foreN: -50, upF: -5, foreF: -50, handN: "open", handF: "open", headRot: -10 - 25 * t, face: { mouth: "smile", brow: 0.5 } }), C.higuita, 300, GY, PS);
  const [bx, by] = l < kKick ? [dx - 80 * PS, GY - 22] : crossBall((l - kKick) / (len - kKick + 30), dx - 80 * PS, GY - 22, 420, GY - 300, 900);
  s += `<ellipse cx="${f2(bx)}" cy="${GY}" rx="${f2(22 * (1 - 0.5 * clamp((GY - by) / 900)))}" ry="6" fill="#000" fill-opacity="0.3"/>` + bola(bx, by, 30, { ang: -l * 10 });
  // rastro do arco (linha pontilhada que vai sumindo)
  if (l >= kKick) for (let i = 1; i < 10; i++) { const kk = (l - kKick - i * 2) / (len - kKick + 30); if (kk > 0) { const [px, py] = crossBall(kk, dx - 80 * PS, GY - 22, 420, GY - 300, 900); s += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(8 - i * 0.6)}" fill="#fff" fill-opacity="${f2(0.4 - i * 0.04)}"/>`; } }
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= kKick + 30 ? bigWord("EASY CATCH?", l - kKick - 30, "#f4f4f0", 900, 150) : ""); }

// ---------- 3 · close: as mãos vão para trás das costas, sorriso; a bola caindo lá em cima ----------
function shHands(l, len, kH) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1, y0: 0, y1: 30 }], 540, 1000), u = BZ.out(clamp((l - kH + 10) / 10));
  let s = arena(l, { y0: 300, h: 560, jump: 0.1 }) + `<rect width="1080" height="1920" fill="#050812" fill-opacity="0.35"/>`;
  const by = -80 + 900 * clamp(l / (len + 40)) ** 1.6, bx = 760 - 120 * clamp(l / (len + 40));
  s += bola(bx, by, 56, { ang: l * 6 });
  s += whoV("front", { armL: [lerp(30, 24, u), lerp(20, -110, u)], armR: [lerp(30, 24, u), lerp(20, -110, u)], handL: u > 0.5 ? "fist" : "open", handR: u > 0.5 ? "fist" : "open", headRot: -8 + 4 * Math.sin(l * 0.07), face: { mouth: u > 0.3 ? "smile" : "o", brow: lerp(0.4, 0.9, u) } }, C.higuita, 540, 2520, 1.75);
  return c.open + s + c.close + SHADE(800, 0.5) + (l >= kH + 4 ? bigWord("NO HANDS", l - kH - 4, "#f2c400", 830, 150) : ""); }

// ---------- 4 · o escorpião: passo, mergulho para a frente, calcanhares na bola (freeze 18 quadros), a bola volta para o campo ----------
function shScorp(l, len, kD, kHeel, kUps) { const c = camBlock(l, len, [{ s0: 1.04, s1: 1.12, x0: 0, x1: -20 }], 540, 1300);
  let s = arena(l, { y0: 300, h: 600, jump: 0.15 + 0.8 * clamp((l - kHeel - FRZ) / 10) }) + goalSide(110, GY, 1.0);
  const frz = l >= kHeel && l < kHeel + FRZ, lf = frz ? kHeel : l >= kHeel + FRZ ? l - FRZ : l;   // relógio da ação (parado no freeze)
  const PS = 0.95, gx = 330;
  // u: 0 antes do mergulho, 1 no toque; depois do toque o corpo cai de volta (aterrissa nas mãos)
  const u = lf < kD ? 0 : lf < kHeel ? (lf - kD) / (kHeel - kD) : 1, after = Math.max(0, lf - kHeel);
  const fwd = 150 * BZ.io(clamp(u)) + 4 * after, rise = 60 * Math.sin(Math.PI * clamp(u * 0.9)) - Math.min(60, after * 5);
  const sc = scorpion(gx + fwd, GY - rise, PS, Math.max(0, u - Math.min(0.5, after / 30)), { rot: 135 });
  if (lf < kD) { const an = clamp((kD - lf) / 8); s += whoV("side", PZ({ ...REST, hip: [X0, H + 40 * (1 - an)], lean: 14 * (1 - an), upN: 20, foreN: -40, upF: 30, foreF: -40, handN: "open", handF: "open", headRot: -24, face: { mouth: "smile", brow: 0.6 } }), C.higuita, gx, GY, PS); }
  else s += sc.svg;
  // a bola: desce até os calcanhares; no toque volta para a direita, alto
  let bx, by; const hit = [sc.heel[0] + 24, sc.heel[1] - 52];
  if (lf < kHeel) { const k = clamp((lf - (kHeel - 34)) / 34), k0 = clamp(lf / (kHeel - 34)); bx = lerp(lerp(980, 860, k0), hit[0], k); by = lerp(lerp(-40, 180, k0), hit[1], k ** 1.3); }
  else { const k = clamp(after / 26); bx = hit[0] + 900 * k; by = hit[1] - 600 * Math.sin(Math.PI * k * 0.7); }
  s += bola(bx, by, 34, { ang: lf * 12, ground: GY });
  if (frz) s += `<circle cx="${f2(hit[0])}" cy="${f2(hit[1])}" r="${f2(60 + 4 * (l - kHeel))}" fill="none" stroke="#fff" stroke-width="${f2(Math.max(0, 10 - (l - kHeel) * 0.5))}" stroke-opacity="${f2(0.6 * (1 - (l - kHeel) / FRZ))}"/>`;
  const fl = l >= kHeel && l - kHeel < 8 ? 0.18 * (1 - (l - kHeel) / 8) : 0;
  const upd = l >= kUps ? BZ.io(clamp((l - kUps) / 10)) : 0;
  return c.open + s + c.close + flashRect(fl) + SHADE(800, 0.5) + (l >= kHeel ? bigWord("SCORPION", l - kHeel, "#b8f135", 860, 190, 180 * upd) : ""); }

// ---------- 5 · a arquibancada levanta: flashes, braços para cima ----------
function shCrowd(l, len) { const c = camBlock(l, len, [{ s0: 1.08, s1: 1.0 }], 540, 900);
  let s = arena(l, { y0: 360, h: 1000, jump: 1.0, ts: 1.0 }) + flashes(l, 400, 1320, 22, 1);
  return c.open + s + c.close + SHADE(800, 0.45); }

const HOOK = ["HE REALLY|DID THIS", 2];
const S = { wem: q(SEG[1][0]) - 2, cross: q(SEG[2][0]) - 2, hands: q(SEG[3][0]) - 2, scorp: q(SEG[4][0]) - 4, crowd: q(SEG[5][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.wem) { sc = shHook(f, S.wem); tx = textStatic(HOOK[0], HOOK[1], { size: 140, y: 430 }); }
  else if (f < S.cross) sc = shWembley(f - S.wem, S.cross - S.wem);
  else if (f < S.hands) sc = shCross(f - S.cross, S.hands - S.cross, 18);
  else if (f < S.scorp) sc = shHands(f - S.hands, S.scorp - S.hands, q(T_HANDS) - S.hands);
  else if (f < S.crowd) sc = shScorp(f - S.scorp, S.crowd - S.scorp, q(T_DIVE) - S.scorp, q(T_HEEL) - S.scorp, q(T_UPS) - S.scorp);
  else if (f < S.end) sc = shCrowd(f - S.crowd, S.end - S.crowd);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.06, 1.0); }   // volta ao escorpião do quadro 0 (loop)
  if (f < S.end && f >= S.wem) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("GENIUS OR|MADNESS?", 2, l, { size: 120, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
