// Football Mythos · #65 "He Made Footballers Rich. Then This Happened." — PRINCIPAL (ironia do destino + injustiça, ~36 s, loop) · DATADO 15/12
// Bélgica, 1990: o contrato de Jean-Marc Bosman com o RFC Liège termina; o Dunkerque (França) quer contratá-lo; o Liège bloqueia e corta o salário.
// Ele leva o futebol à Justiça; cinco anos depois, em 15/12/1995, o Tribunal de Justiça da UE dá razão a ele: jogador sem contrato sai de graça.
// Os salários explodem; a carreira dele já tinha acabado e as custas levaram quase tudo. Tom respeitoso; nada da vida pessoal fora da narração.
// Sem escudo do Liège, sem logo de clube nem símbolo de tribunal. v1 (14/12, animador-lote3) nos critérios v2.1.
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, flashRect, f2, who, stadium, BZ, clamp, rng } from "./fm2.mjs";
import { REST, PZ, runPose, X0, sitSide } from "./fmkit.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["He made footballers millions. Except himself.", "Belgium, 1990. Jean-Marc Bosman's contract with Liège runs out.", "A French club, Dunkerque, wants him.",
  "Liège says no. And slashes his wage.", "So he takes football itself to court.", "It takes five years.", "December 15, 1995. He wins.",
  "Out of contract? Players can now walk away for free.", "Wages explode. A whole generation gets rich.", "Bosman? His career was already gone. The legal fees took almost everything.",
  "Hero of football... or its forgotten victim?"];
export const PLAN = [[0.08, 3.26], [3.58, 8.28], [8.6, 10.45], [10.77, 13.47], [13.79, 15.65], [15.97, 17.17], [18.04, 21.01], [21.33, 24.07], [24.39, 27.41], [27.98, 32.22], [32.74, 35.42]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).bosman, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).bosman; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
// marcas medidas no wav montado (alinhamento por palavra, 14/12)
const T_DUNK = 9.32, T_NO = 11.56, T_SLASH = 12.17, T_WINS = 20.44, T_FREE = 23.73, T_EXPL = 24.95, T_GONE = 29.63;
export const FRZ = 18;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T_WINS), silence: [q(SEG[5][1]) + 2, q(SEG[6][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(SEG[5][1]) + 2, q(SEG[6][0]) - 2], [q(T_WINS), q(T_WINS) + FRZ], [q(QA) + 24, N]];
export let DOODLE = 0;
const C = castL1Plain("p65_bosman");
const lerp = (a, b, u) => a + (b - a) * u;

// ---------- pose viva + poeira de luz ----------
let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, yMax = 1920, n = 26, col = "#fff6d8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6500 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  if (y < yMax) s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }

// ---------- legenda ----------
const HL = [99, 7, 3, 4, 5, 2, 3, 8, 5, 10, 99];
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

// ---------- a mesa: fundo azul-noite, luz de luminária de cima ----------
const night = (id = "nb") => `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.75"><stop offset="0" stop-color="#1d3f94"/><stop offset="1" stop-color="#040a2a"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
const lampCone = (l, x = 540, k = 1) => { const fl = 0.92 + 0.08 * Math.sin(l * 0.31) * Math.sin(l * 0.07);
  return `<linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b0" stop-opacity="${f2(0.32 * fl * k)}"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient><path d="M${x - 80},-20 L${x + 80},-20 L${x + 620},1700 L${x - 620},1700 Z" fill="url(#cone)"/>`; };
// contrato de papel (genérico: "PLAYER CONTRACT", linhas de texto, linha de assinatura)
function contract(cx, cy, s, rot, l, o = {}) {
  let g = `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(rot)}) scale(${f2(s)})"><rect x="-322" y="-432" width="660" height="880" rx="10" fill="#000" fill-opacity="0.35"/>`;
  g += `<rect x="-330" y="-440" width="660" height="880" rx="8" fill="#f0d49c"/><rect x="-330" y="-440" width="660" height="880" rx="8" fill="none" stroke="#b08a48" stroke-width="4"/>`;
  g += `<text y="-350" font-family="Barlow Condensed" font-weight="800" font-size="62" text-anchor="middle" fill="#2a2418" letter-spacing="4">PLAYER CONTRACT</text><rect x="-240" y="-325" width="480" height="5" fill="#2a2418" fill-opacity="0.6"/>`;
  for (let i = 0; i < 13; i++) { const R = rng(6600 + i), w = 380 + R() * 180; g += `<rect x="-270" y="${-280 + i * 44}" width="${f2(Math.min(540, w))}" height="12" rx="6" fill="#7a5420" fill-opacity="0.5"/>`; }
  g += `<rect x="-270" y="330" width="240" height="4" fill="#2a2418"/><rect x="40" y="330" width="230" height="4" fill="#2a2418"/><text x="-150" y="370" font-family="Barlow Condensed" font-size="30" text-anchor="middle" fill="#6f6650">PLAYER</text><text x="155" y="370" font-family="Barlow Condensed" font-size="30" text-anchor="middle" fill="#6f6650">CLUB</text>`;
  if (o.year) g += `<text x="250" y="-395" font-family="Barlow Condensed" font-weight="800" font-size="40" text-anchor="end" fill="#6f6650">${o.year}</text>`;
  return g + `</g>`; }
// carimbo: entra grande e assenta (mola); cor e palavra trocáveis
function stamp(cx, cy, s, l, word = "TRANSFER DENIED", col = "#d0211c", o = {}) { if (l < 0) return ""; const u = clamp(l / 7), sp = 1 + 0.5 * Math.exp(-6 * u) * Math.cos(9 * u), op = clamp(l / 3);
  const w = o.w ?? 640;
  return `<g transform="translate(${f2(cx)} ${f2(cy)}) rotate(${f2(o.rot ?? -14)}) scale(${f2(s * sp)})" opacity="${f2(op * 0.92)}"><rect x="${-w / 2}" y="-80" width="${w}" height="160" rx="18" fill="none" stroke="${col}" stroke-width="16"/><rect x="${-w / 2 + 16}" y="-64" width="${w - 32}" height="128" rx="10" fill="none" stroke="${col}" stroke-width="5"/>` +
    `<text y="28" font-family="Barlow Condensed" font-weight="800" font-size="${o.fs ?? 70}" text-anchor="middle" fill="${col}" letter-spacing="3">${word}</text></g>`; }
const desk = (y) => `<rect y="${y}" width="1080" height="${1920 - y}" fill="#3a2618"/><rect y="${y}" width="1080" height="14" fill="#5a3c26"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0,${y + 60 + i * 70} Q540,${y + 40 + i * 70} 1080,${y + 70 + i * 70}" stroke="#2c1c10" stroke-width="4" fill="none" opacity="0.6"/>`).join("");
const clock = (x, y, r, l) => { const a = (l * 6 * Math.PI) / 180; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9e2d0" stroke="#2a2418" stroke-width="8"/>` + Array.from({ length: 12 }, (_, i) => { const t = (i * Math.PI) / 6; return `<rect x="${f2(x + Math.sin(t) * r * 0.8 - 3)}" y="${f2(y - Math.cos(t) * r * 0.8 - 8)}" width="6" height="16" fill="#2a2418" transform="rotate(${i * 30} ${f2(x + Math.sin(t) * r * 0.8)} ${f2(y - Math.cos(t) * r * 0.8)})"/>`; }).join("") +
  `<path d="M${x},${y} L${f2(x + Math.sin(a / 60) * r * 0.5)},${f2(y - Math.cos(a / 60) * r * 0.5)}" stroke="#2a2418" stroke-width="10" stroke-linecap="round"/><path d="M${x},${y} L${f2(x + Math.sin(a) * r * 0.75)},${f2(y - Math.cos(a) * r * 0.75)}" stroke="#c0281c" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="#2a2418"/>`; };

// ---------- 0 · gancho = capa: o contrato com o carimbo TRANSFER DENIED ----------
function shHook(l, len, s0 = 1.0, s1 = 1.05) { const c = camBlock(l, len, [{ s0, s1 }], 540, 1150);
  let s = night() + lampCone(l) + `<ellipse cx="540" cy="1700" rx="520" ry="60" fill="#000" fill-opacity="0.3"/>`;
  const bx = 8 * Math.sin(l * 0.09), by = 8 * Math.sin(l * 0.07 + 1), br = -5 + 1.4 * Math.sin(l * 0.06);
  s += `<g transform="translate(${f2(bx)} ${f2(by)}) rotate(${f2(br + 5)} 540 1250)">` + contract(540, 1250, 1.08, -5, l) + stamp(540, 1250, 1.0, 99) + `</g>`;
  return c.open + s + dust(l, 1920, 30) + c.close + SHADE(760, 0.5); }

// ---------- 1 · Bélgica 1990: Bosman à mesa, a caneta parada sobre o contrato; relógio de parede ----------
function shDesk(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.12, x0: 20, x1: -30 }], 540, 1200);
  let s = night("nb1") + `<rect width="1080" height="1920" fill="#10245a" fill-opacity="0.4"/>` + clock(870, 1150, 100, l) + lampCone(l, 420, 0.9);
  s += whoV("front", { armL: [14, 20], armR: [16, 22], handL: "fist", handR: "fist", headRot: -3 + 2 * Math.sin(l * 0.05), face: { mouth: "press", brow: -0.2, look: [0, 6] } }, C.bos, 470, 2050, 1.25);
  s += desk(1480) + `<g transform="translate(470 1600) scale(1 0.42)">` + contract(0, 0, 0.62, 0, l, { year: "1990" }) + `</g>`;
  const pen = 4 * Math.sin(l * 0.12); s += `<g transform="translate(${f2(560 + pen)} ${f2(1540 + pen)}) rotate(-30)"><rect x="-8" y="-120" width="16" height="140" rx="6" fill="#1b1d22"/><path d="M-8,20 L0,44 L8,20 Z" fill="#c9a24a"/></g>`;
  return c.open + s + dust(l, 1920, 22) + c.close + SHADE(800, 0.5) + (l >= 12 ? bigWord("BELGIUM · 1990", l - 12, "#b8f135", 820, 140) : ""); }

// ---------- 2 · o telefone toca (um clube francês); a mão atende ----------
function phone(x, y, s, l, ring) { const sh = ring ? 6 * Math.sin(l * 2.2) : 0; let g = `<g transform="translate(${f2(x + sh)} ${y}) scale(${s})">`;
  g += `<path d="M-200,60 L-150,-60 L150,-60 L200,60 Z" fill="#7a1c22"/><rect x="-210" y="56" width="420" height="40" rx="10" fill="#5a1218"/><circle cy="0" r="78" fill="#e9e2d0"/><circle cy="0" r="30" fill="#7a1c22"/>` +
    Array.from({ length: 10 }, (_, i) => { const t = (i * 2 * Math.PI) / 12 - 1.2; return `<circle cx="${f2(Math.cos(t) * 56)}" cy="${f2(Math.sin(t) * 56)}" r="11" fill="#7a1c22"/>`; }).join("");
  return g + `</g>`; }
function handset(x, y, s, rot) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${s})"><path d="M-220,-20 Q0,-70 220,-20 L230,30 Q170,40 140,10 L-140,10 Q-170,40 -230,30 Z" fill="#8a2028" stroke="#3a0c10" stroke-width="6"/></g>`; }
function shPhone(l, len, kAns) { const c = camBlock(l, len, [{ s0: 1.02, s1: 1.16, x0: -20, x1: 20 }], 540, 1250), ring = l < kAns;
  let s = night("nb2") + lampCone(l, 540, 0.9) + desk(1380);
  const up = BZ.io(clamp((l - kAns) / 10));
  s += phone(540, 1300, 1.4, l, ring) + handset(540, lerp(1180, 820, up), 1.4, lerp(0, -18, up));
  if (ring) for (let i = 0; i < 3; i++) { const p = ((l + i * 5) % 15) / 15; s += `<path d="M${f2(220 - 60 * p)},${f2(1060 - 40 * p)} q-30,40 0,80" stroke="#fff6c8" stroke-width="8" fill="none" stroke-opacity="${f2(0.8 * (1 - p))}"/><path d="M${f2(860 + 60 * p)},${f2(1060 - 40 * p)} q30,40 0,80" stroke="#fff6c8" stroke-width="8" fill="none" stroke-opacity="${f2(0.8 * (1 - p))}"/>`; }
  // a mão que atende (pele + manga do agasalho)
  if (up > 0) s += `<g transform="translate(${f2(lerp(760, 690, up))} ${f2(lerp(1300, 900, up))}) rotate(-20)"><rect x="-60" y="0" width="120" height="420" rx="40" fill="#4a5a6e"/><ellipse cx="0" cy="-10" rx="62" ry="54" fill="#e6b796" stroke="#6b3e2a" stroke-width="5"/></g>`;
  return c.open + s + dust(l, 1920, 22) + c.close + SHADE(800, 0.5) + (l >= 8 ? bigWord("FRANCE CALLING", l - 8, "#f4f4f0", 1000, 130) : ""); }

// ---------- 3 · "Liège says no" (carimbo) e o contracheque cortado pela tesoura ----------
function payslip(cx, cy, s, cut, l) { const g0 = `<rect x="-300" y="-150" width="600" height="300" rx="8" fill="#e9f0e4"/><text x="-260" y="-80" font-family="Barlow Condensed" font-weight="800" font-size="52" fill="#2a3a24">WAGE</text>` +
    Array.from({ length: 4 }, (_, i) => `<rect x="-260" y="${-40 + i * 40}" width="${300 - i * 40}" height="12" rx="6" fill="#6f7a62" fill-opacity="0.5"/>`).join("") + `<text x="250" y="90" font-family="Barlow Condensed" font-weight="800" font-size="90" text-anchor="end" fill="#2a3a24">€ ▮▮▮▮</text>`;
  const d = 60 * cut, r = 8 * cut;
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><clipPath id="psL"><rect x="-310" y="-160" width="310" height="320"/></clipPath><clipPath id="psR"><rect x="0" y="-160" width="310" height="320"/></clipPath>` +
    `<g clip-path="url(#psL)" transform="translate(${f2(-d)} ${f2(d * 0.3)}) rotate(${f2(-r)})">${g0}</g><g clip-path="url(#psR)" transform="translate(${f2(d)} ${f2(d * 0.8)}) rotate(${f2(r * 1.5)})">${g0}</g></g>`; }
function scissors(x, y, s, open) { const a = 18 * open; return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${s})"><g transform="rotate(${f2(-a)})"><path d="M0,0 L-260,-14 L-260,6 Z" fill="#cfd6de" stroke="#4a5462" stroke-width="5"/><circle cx="70" cy="-30" r="42" fill="none" stroke="#c0281c" stroke-width="18"/></g>` +
  `<g transform="rotate(${f2(a)})"><path d="M0,0 L-260,14 L-260,-6 Z" fill="#e2e8ee" stroke="#4a5462" stroke-width="5"/><circle cx="70" cy="30" r="42" fill="none" stroke="#c0281c" stroke-width="18"/></g><circle r="10" fill="#4a5462"/></g>`; }
function shNo(l, len, kN, kS) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1150);
  let s = night("nb3") + lampCone(l) + desk(1650);
  if (l < kS - 4) { s += contract(540, 1150, 1.0, -3, l) + stamp(540, 1150, 0.95, l - kN); }
  else { const k = l - kS, cut = BZ.out(clamp((k - 10) / 8)), x = lerp(1100, 320, BZ.io(clamp(k / 12)));
    s += payslip(540, 1150, 1.3, cut, l) + scissors(x + 60, 1150, 1.2, Math.abs(Math.sin(k * 0.5)) * (1 - cut)); }
  return c.open + s + c.close + flashRect(l >= kN && l - kN < 5 ? 0.14 * (1 - (l - kN) / 5) : 0) + SHADE(800, 0.5); }

// ---------- 4 · a escadaria do tribunal: ele pequeno subindo ----------
function shStairs(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1, y0: 40, y1: -20 }], 540, 1100);
  let s = `<linearGradient id="skC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3a8c"/><stop offset="1" stop-color="#6a8ad8"/></linearGradient><rect width="1080" height="1920" fill="url(#skC)"/>`;
  s += `<path d="M60,520 L540,300 L1020,520 Z" fill="#cfd2d8"/><rect x="60" y="520" width="960" height="60" fill="#b8bcc6"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${110 + i * 160}" y="580" width="70" height="620" fill="#d8dbe2"/><rect x="${110 + i * 160}" y="580" width="20" height="620" fill="#a8adba"/>`;
  s += `<rect x="60" y="1200" width="960" height="40" fill="#b8bcc6"/>`;
  for (let i = 0; i < 14; i++) s += `<rect x="${-20 - i * 10}" y="${1240 + i * 48}" width="${1120 + i * 20}" height="48" fill="${i % 2 ? "#c9ccd4" : "#bec2cb"}"/><rect x="${-20 - i * 10}" y="${1240 + i * 48}" width="${1120 + i * 20}" height="6" fill="#e4e6ea"/>`;
  const u = clamp(l / len), y = lerp(1880, 1500, u), x = lerp(600, 560, u), step = Math.abs(Math.sin(l * 0.35));
  s += whoV("back", { armL: [14 + 10 * step, 10], armR: [14 + 10 * (1 - step), 10], bob: -8 * step }, C.bos, x, y, 0.38);
  return c.open + s + c.close + SHADE(800, 0.45); }

// ---------- 5 · cinco anos: folhas de calendário voando, ele sozinho no banco do corredor ----------
function shYears(l, len, kG) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.06 }], 540, 1200);
  let s = `<rect width="1080" height="1920" fill="#241c52"/><rect y="0" width="1080" height="1250" fill="#33286e"/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${i * 240 - 60}" y="300" width="160" height="700" fill="#463a8a"/><rect x="${i * 240 - 50}" y="310" width="140" height="680" fill="#5a4aa8" opacity="0.5"/>`).join("") + `<rect y="1250" width="1080" height="670" fill="#1a1440"/>`;
  s += `<rect x="200" y="1370" width="680" height="40" rx="8" fill="#5a3c26"/><rect x="230" y="1410" width="24" height="130" fill="#3a2618"/><rect x="826" y="1410" width="24" height="130" fill="#3a2618"/>`;
  s += whoV("side", sitSide(X0, { lean: 14 }), C.bos, 520, 1560, 0.82);
  const yr = Math.min(1995, 1990 + Math.floor(clamp(l / (kG - 6)) * 5.99));
  for (let i = 0; i < 9; i++) { const R = rng(6700 + i), p = ((l * (1.4 + R()) + R() * 60) % 60) / 60; const x = 100 + R() * 880 + 60 * Math.sin(l * 0.1 + i), y = 1300 - p * 1500, rr = (l * (4 + R() * 6) + i * 40) % 360;
    s += `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rr)})" opacity="${f2(Math.sin(Math.PI * p))}"><rect x="-60" y="-70" width="120" height="140" rx="6" fill="#f4f0e4"/><rect x="-60" y="-70" width="120" height="30" rx="6" fill="#c0281c"/></g>`; }
  const big = `<g transform="translate(540 820) scale(0.8)"><rect x="-230" y="-160" width="460" height="300" rx="16" fill="#f4f0e4"/><rect x="-230" y="-160" width="460" height="80" rx="16" fill="#c0281c"/><text y="90" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="170" text-anchor="middle" fill="#2a2418">${yr}</text></g>`;
  // 0,5 s de silêncio no fim do bloco: o martelo parado no alto
  let g = ""; if (l >= kG) { const u = BZ.out(clamp((l - kG) / 8)); g = `<rect width="1080" height="1920" fill="#0a1440" opacity="${f2(0.85 * u)}"/>` + gavel(560, 980, 1.3, 0, u); }
  return c.open + s + big + c.close + g + SHADE(800, 0.5); }
function gavel(x, y, s, down, op = 1) { const a = lerp(38, -4, down);
  return `<g opacity="${f2(op)}"><rect x="${x - 220}" y="${y + 260}" width="440" height="60" rx="14" fill="#5a3c26"/><rect x="${x - 200}" y="${y + 250}" width="400" height="20" rx="8" fill="#7a5236"/>` +
    `<g transform="translate(${x + 200 * s} ${y + 200 * s}) rotate(${f2(a)}) scale(${s})"><rect x="-300" y="-14" width="300" height="28" rx="12" fill="#7a5236"/><rect x="-380" y="-70" width="110" height="140" rx="22" fill="#5a3c26"/><rect x="-380" y="-70" width="110" height="24" rx="10" fill="#8a6040"/><rect x="-380" y="46" width="110" height="24" rx="10" fill="#8a6040"/></g></g>`; }

// ---------- 6 · 15/12/1995: o martelo desce (freeze), o carimbo vira verde FREE ----------
function shWins(l, len, kW) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.18, y0: 0, y1: -30 }], 540, 1150), frz = l >= kW && l < kW + FRZ, lf = frz ? kW : l >= kW + FRZ ? l - FRZ : l;
  let s = night("nb6") + lampCone(l, 540, 1.1);
  const down = BZ.in(clamp((lf - (kW - 5)) / 5));
  if (lf < kW + 1) s += `<rect width="1080" height="1920" fill="#0a1440" opacity="0.85"/>` + gavel(560, 980, 1.3 * (1 + 0.06 * clamp(lf / kW)), down - 0.5 * clamp(lf / (kW - 5)) * (1 - down)) + `<ellipse cx="560" cy="1240" rx="${f2(300 + 60 * Math.sin(l * 0.15))}" ry="${f2(120 + 30 * Math.sin(l * 0.15))}" fill="#ffe9b0" fill-opacity="${f2(0.08 + 0.05 * Math.sin(l * 0.23))}"/>`;
  else { const k = lf - kW - 1; s += contract(540, 1180, 1.05, -4, l, { year: "1995" }) + (k < 8 ? stamp(540, 1180, 1.0, 99, "TRANSFER DENIED", "#d0211c", {}) : "") + stamp(540, 1180, 1.25, k - 3, "FREE", "#1f9a4a", { w: 380, fs: 120, rot: -8 }); }
  if (frz) s += `<circle cx="560" cy="1240" r="${f2(80 + 8 * (l - kW))}" fill="none" stroke="#fff6c8" stroke-width="${f2(Math.max(0, 12 - (l - kW) * 0.6))}" stroke-opacity="${f2(0.6 * (1 - (l - kW) / FRZ))}"/>`;
  return c.open + s + dust(l, 1920, 34, "#ffe9b0") + c.close + flashRect(l >= kW && l - kW < 8 ? 0.16 * (1 - (l - kW) / 8) : 0) + SHADE(760, 0.5) + (l >= 6 && lf < kW + 1 ? bigWord("DEC 15, 1995", l - 6, "#b8f135", 820, 130) : ""); }

// ---------- 7 · sem contrato: os jogadores saem por uma porta aberta, de graça ----------
function shDoor(l, len, kF) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.07 }], 540, 1300);
  let s = `<rect width="1080" height="1920" fill="#16245a"/><rect y="1500" width="1080" height="420" fill="#101a44"/>`;
  const op = BZ.out(clamp(l / 10)); s += `<rect x="330" y="700" width="420" height="800" fill="#fff4cc"/><path d="M330,1500 L750,1500 L1080,1920 L0,1920 Z" fill="#fff4cc" fill-opacity="${f2(0.25 * op)}"/>`;
  s += `<path d="M330,700 L${f2(330 - 200 * op)},660 L${f2(330 - 200 * op)},1540 L330,1500 Z" fill="#5a3c26"/>`;
  const R = [[C.p1, 0], [C.p2, 16], [C.p3, 32]];
  for (const [M, d] of R) { const k = l - d; if (k < 0) continue; const u = clamp(k / 40), x = lerp(540, 540, u), y = lerp(1950, 1500, u), sc = lerp(0.9, 0.42, u);
    if (u < 1) s += whoV("back", { armL: [14 + 12 * Math.sin(k * 0.35), 10], armR: [14 - 12 * Math.sin(k * 0.35), 10], bob: -10 * Math.abs(Math.sin(k * 0.35)) }, M, x + (d - 16) * 6, y, sc); }
  return c.open + s + dust(l, 1920, 16, "#fff4cc") + c.close + SHADE(800, 0.5) + (l >= kF - 6 ? bigWord("FREE TRANSFER", l - kF + 6, "#b8f135", 1040, 140) : ""); }

// ---------- 8 · os salários explodem: contratos com zeros se multiplicando, holofotes ----------
function shRich(l, len, kE) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.1 }], 540, 1150), k = l - kE;
  let s = `<rect width="1080" height="1920" fill="#0b1226"/>`;
  for (let i = 0; i < 3; i++) { const a = -20 + 20 * i + 14 * Math.sin(l * 0.05 + i * 2); s += `<path d="M${280 + i * 260},1920 L${f2(280 + i * 260 + Math.tan((a - 8) * Math.PI / 180) * 1800)},0 L${f2(280 + i * 260 + Math.tan((a + 8) * Math.PI / 180) * 1800)},0 Z" fill="#fff6c8" fill-opacity="0.08"/>`; }
  const n = k < 0 ? 1 : Math.min(9, 1 + Math.floor(k / 4));
  for (let i = 0; i < n; i++) { const R = rng(6800 + i), x = i === 0 ? 540 : 120 + R() * 840, y = i === 0 ? 1150 : 700 + R() * 1000, rr = -20 + R() * 40, sc = i === 0 ? 0.7 : 0.32 + R() * 0.12, e = i === 0 ? 1 : BZ.out(clamp((k - i * 4) / 6));
    s += `<g opacity="${f2(e)}">` + contract(x, y, sc * (0.8 + 0.2 * e), rr, l) + `</g>`; }
  const zeros = k < 0 ? "100,000" : ["100,000", "1,000,000", "10,000,000", "100,000,000"][Math.min(3, Math.floor(k / 12))];
  s += `<g transform="translate(540 1460)"><rect x="-420" y="-90" width="840" height="150" rx="16" fill="#0b0d14" stroke="#b8f135" stroke-width="6"/><text y="34" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="110" text-anchor="middle" fill="#b8f135">€ ${zeros}</text></g>`;
  return c.open + s + dust(l, 1920, 16) + c.close + SHADE(800, 0.5); }

// ---------- 9 · Bosman sozinho no estádio vazio; os refletores apagam um a um ----------
function shAlone(l, len, kG) { const c = camBlock(l, len, [{ s0: 1.12, s1: 1.0, x0: -40, x1: 40 }], 540, 1300);
  const off = Math.max(0, Math.floor((l - kG) / 12));
  let s = stadium(l, { cols: ["#2a3148", "#262c40", "#30364a"], sky: ["#060b1c", "#141d3a"], night: false, standCol: "#141826", y0: 360, h: 640, jump: 0 });
  for (let i = 0; i < 4; i++) { const on = i >= off, x = 140 + i * 266; s += `<rect x="${x - 6}" y="140" width="12" height="260" fill="#3a3f52"/><rect x="${x - 60}" y="110" width="120" height="50" rx="6" fill="${on ? "#fff6c8" : "#2a2f40"}"/>` + (on ? `<path d="M${x - 50},160 L${x + 50},160 L${x + 260},1920 L${x - 260},1920 Z" fill="#fff6c8" fill-opacity="0.06"/>` : ""); }
  s += `<rect y="1070" width="1080" height="850" fill="#1f4a26"/><rect width="1080" height="1920" fill="#060b1c" fill-opacity="${f2(0.1 * Math.min(4, off))}"/>`;
  s += whoV("front", { armL: [8, 6], armR: [8, 6], headRot: 2 * Math.sin(l * 0.04), face: { mouth: "sad", brow: -0.6, look: [0, 6] } }, C.bos, 540, 1880, 0.62);
  return c.open + s + dust(l, 1920, 30, "#cfd8ff") + c.close + SHADE(800, 0.5); }

const HOOK = ["THE MAN WHO|FREED FOOTBALL", 3];
const S = { desk: q(SEG[1][0]) - 2, phone: q(SEG[2][0]) - 2, no: q(SEG[3][0]) - 2, stairs: q(SEG[4][0]) - 2, years: q(SEG[5][0]) - 2, wins: q(SEG[6][0]) - 2, door: q(SEG[7][0]) + 16, rich: q(SEG[8][0]) - 2, alone: q(SEG[9][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.desk) { sc = shHook(f, S.desk); tx = textStatic(HOOK[0], HOOK[1], { size: 118, y: 430, maxW: 900 }); }
  else if (f < S.phone) sc = shDesk(f - S.desk, S.phone - S.desk);
  else if (f < S.no) sc = shPhone(f - S.phone, S.no - S.phone, q(T_DUNK) + 6 - S.phone);
  else if (f < S.stairs) sc = shNo(f - S.no, S.stairs - S.no, q(T_NO) - S.no, q(T_SLASH) - S.no);
  else if (f < S.years) sc = shStairs(f - S.stairs, S.years - S.stairs);
  else if (f < S.wins) sc = shYears(f - S.years, S.wins - S.years, q(SEG[5][1]) + 2 - S.years);
  else if (f < S.door) sc = shWins(f - S.wins, S.door - S.wins, q(T_WINS) - S.wins);
  else if (f < S.rich) sc = shDoor(f - S.door, S.rich - S.door, q(T_FREE) - S.door);
  else if (f < S.alone) sc = shRich(f - S.rich, S.alone - S.rich, q(T_EXPL) - S.rich);
  else if (f < S.end) sc = shAlone(f - S.alone, S.end - S.alone, q(T_GONE) - S.alone);
  else { const l = f - S.end; sc = shHook(l, N - S.end, 1.05, 1.0); }   // volta ao contrato do quadro 0 (loop)
  if (f < S.end && f >= S.desk) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("HERO OR|VICTIM?", 2, l, { size: 130, y: 450, maxW: 900, style: "blur", stagger: 1 }); }
  sc += vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
