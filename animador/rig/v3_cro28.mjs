// Football Mythos · #28 "This Country Was 7 Years Old at the World Cup" — LEVE, corte de ~20 s do vídeo publicado da Croácia 1998 (qSNRj_Heuls).
// Este módulo desenha só os planos NOVOS (gancho com o Šuker de frente e a pergunta final); os planos do meio são do vídeo publicado
// (referencia/publicados-antigos/croacia98-suker/football-mythos_croacia98-suker_v4.mp4), colados quadro a quadro pelo lote3/cro28/montar.py.
// Camisa: a reserva AZUL com painéis em xadrez, a mesma do vídeo publicado (a das quartas contra a Alemanha). Sem escudo.
// Regras de abertura do brief 14/12: quadro 0 = rosto grande de frente, em movimento; muda a cada 0,5 s. v1 (15/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng } from "./fm2.mjs";
import { textBlock } from "./fmstyle.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Šuker's country was only seven years old.", "Greatest debut ever: Croatia 1998… or Senegal 2002?"];
const NAR = "/work/animador/lote3/narr";
let SEG = [[0.06, 2.53], [2.83, 8.1]];
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).cro28; if (s) SEG = s; } catch (e) {}
// trechos do vídeo publicado (s, no original), cortados pela FALA (a voz do original vem ~2 s depois da legenda): "It's the first World Cup" (túnel) ·
// "Quarter-final. Germany. 3–0." (campo, com os três gols) · "Šuker. Left foot." · "Third in the world. On the first try." (pódio)
export const CLIPS = [[5.3, 7.35], [10.3, 14.5], [16.3, 18.6], [25.2, 28.85]];
export const H = 72;                                     // gancho novo: 3 s
const LEN = CLIPS.map(([a, b]) => Math.round((b - a) * 24));
export const CUTS = LEN.reduce((acc, n) => (acc.push(acc[acc.length - 1] + n), acc), [H]); // início de cada trecho; o último = início da pergunta
export const E0 = CUTS[CUTS.length - 1];
export const QOFF = 0.12;                                // a pergunta começa 0,12 s depois do corte
const qd = SEG[1][1] - SEG[1][0];
export const N = E0 + Math.round((qd + QOFF + 0.68) * 24);
// marcas medidas no wav montado (alinhamento por palavra, 15/12): "Croatia" 3,96 s · "Senegal" 6,48 s · fim 8,10 s
const T_CRO = 3.96, T_SEN = 6.48;
const eq = (t) => Math.round((t - SEG[1][0] + QOFF) * 24);
const kCRO = eq(T_CRO) - 2, kSEN = eq(T_SEN) - 3, kLOOP = Math.round((qd + QOFF) * 24) + 2;
export const TL = { N, H, CUTS, E0, QOFF, starts: [0, H, CUTS[CUTS.length - 3], E0], ends: [Math.round(SEG[0][1] * 24), CUTS[CUTS.length - 3], E0, N], qOn: E0, loopAt: N, virada: CUTS[CUTS.length - 2], silence: [E0, E0 + 1], kCRO, kSEN, kLOOP };
export const FREEZE = [];
export const HOLDS = [[E0 + kLOOP, N]];
export let DOODLE = 0;
const C = castL1Plain("p28_cro");
const lerp = (a, b, u) => a + (b - a) * u;
const cam2 = (l, len, cut, A, B, cx, cy) => l < cut ? camBlock(l, cut, [A], cx, cy) : camBlock(l - cut, len - cut, [B], cx, cy);

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 22, col = "#dfe8ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(2800 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
// fundo: estádio à noite (azul-marinho), refletores e a torcida em pontos
function night(id = "nb", c1 = "#183274", c2 = "#040818") { let s = `<radialGradient id="${id}" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient><rect width="1080" height="1920" fill="url(#${id})"/>`;
  const R = rng(911); for (let i = 0; i < 150; i++) { const x = R() * 1080, y = 980 + R() * 420, c = ["#c8192f", "#f7f7f4", "#1a50c2", "#f7f7f4"][i % 4];
    s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(5 + R() * 5)}" fill="${c}" fill-opacity="0.28"/>`; } return s; }
// bandeira xadrez vermelho e branco passando atrás do rosto (entra aos 1,5 s)
function flag(l, k0) { const u = clamp((l - k0) / 40); if (u <= 0) return "";
  const x0 = lerp(-1300, 260, BZ.out(u)), y0 = 520, cs = 92; let s = `<g transform="translate(${f2(x0)} ${f2(y0)}) rotate(-8)" opacity="0.85">`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) { const wv = 18 * Math.sin(c * 0.6 - l * 0.25);
    s += `<rect x="${c * cs}" y="${f2(r * cs + wv)}" width="${cs + 1}" height="${cs + 1}" fill="${(r + c) % 2 ? "#f7f7f4" : "#c8192f"}"/>`; }
  return s + `</g>`; }
function face(M, fc, l, o = {}) { const S = o.s ?? 3.6, hy = o.hy ?? 1000, cx = o.cx ?? 540, arms = o.arms ?? { armL: [6, -100], armR: [6, -100] };
  return whoV("front", { ...arms, handL: "fist", handR: "fist", headRot: (o.rot ?? 0) + 1.5 * Math.sin(l * 0.06), face: fc }, M, cx, hy + 700 * S, S, { close: true }); }
// punhos subindo: braços de baixo (fora do quadro) até o alto, dos lados do rosto
const fists = (u) => ({ armL: [lerp(6, 165, u), lerp(-100, 18, u)], armR: [lerp(6, 165, u), lerp(-100, 18, u)] });
const SHADOW = `<filter id="tsh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity="0.75"/></filter>`;
// título com o limão só nas palavras marcadas (o 7-YEAR-OLD da capa)
function title(lines, o = {}) { if (process.env.FM_NOTEXT) return "";
  return textBlock(lines.map((ln) => ln.map(([w, h]) => [w, h])), { x: o.x ?? 120, y: o.y ?? 430, size: o.size ?? 128, f: o.f ?? 200, style: o.style ?? "blur", key: o.key ?? 0, maxW: 900, stagger: 1 }); }
const HOOKT = [[["ŠUKER'S", false]], [["7-YEAR-OLD", true]], [["COUNTRY", false]]];
const ENDT = [[["CROATIA", false]], [["OR", false], ["SENEGAL?", true]]];
const tag = (t, l, x = 540, y = 700, col = "#f4f4f0", fs = 62) => { const u = BZ.out(clamp(l / 7)), sc = 1 + 0.15 * (1 - u), w = 40 + t.length * fs * 0.55;
  return `<g transform="translate(${x} ${y}) scale(${f2(sc)})" opacity="${f2(u)}"><rect x="${f2(-w / 2)}" y="-58" width="${f2(w)}" height="100" rx="18" fill="#0b0d14" fill-opacity="0.85" stroke="#b8f135" stroke-width="5"/><text y="18" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="${fs}" text-anchor="middle" fill="${col}">${t}</text></g>`; };

// ---------- 0 · gancho = capa: punhos sobem (0 s) → grito (0,5 s) → push-in (1 s) → bandeira xadrez passa atrás (1,5 s) → enquadramento mais perto (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  const push = end ? 1.08 - 0.05 * clamp(l / len) : 1.02 + 0.06 * BZ.io(clamp((l - 24) / 14));
  const c = end ? camBlock(l, len, [{ s0: push, s1: push }], 540, 1100) : cam2(l, len, 48, { s0: push, s1: push, x0: 8 * Math.sin(l * 0.15), x1: 8 * Math.sin(l * 0.15) }, { s0: 1.2, s1: 1.26, x0: 0, x1: -10 }, 540, 1050);
  const up = end ? 1 : BZ.out(clamp((l + 2) / 12)), scream = end ? false : l >= 12;
  const fc = scream ? { mouth: "shout", brow: 1.0, eyes: l % 24 < 12 ? "happy" : undefined } : { mouth: end ? "grin" : "smile", brow: 0.6 };
  const bob = 10 * Math.sin(l * 0.35) * (scream ? 1 : 0.4);
  return c.open + night() + flag(l, end ? -40 : 36) + dust(l) + face(C.suker, fc, l, { s: 4.0, hy: 860 + bob, arms: fists(up), rot: scream ? 3 * Math.sin(l * 0.4) : 0 }) + c.close + SHADE(700, 0.45); }

// ---------- 7 · a pergunta: Šuker (GREATEST DEBUT EVER?) → tela dividida CROATIA 1998 | SENEGAL 2002 → volta ao gancho (loop) ----------
function shAsk(l, len) {
  if (l < kCRO) { const c = camBlock(l, kCRO, [{ s0: 1.14, s1: 1.04 }], 540, 1050);
    return c.open + night() + flag(l, -40) + dust(l) + face(C.suker, { mouth: "grin", brow: 0.7 }, l, { s: 4.0, hy: 860, arms: fists(1) }) + c.close + SHADE(700, 0.45) + tag("GREATEST DEBUT EVER?", l, 540, 700, "#f4f4f0", 60); }
  if (l < kLOOP) { const k = l - kCRO, ks = l - kSEN, rev = clamp(ks / 8);
    const cl = camBlock(k, kLOOP - kCRO, [{ s0: 1.0, s1: 1.12, x0: 0, x1: 12 }], 270, 1100), cr = camBlock(Math.max(0, ks), kLOOP - kSEN, [{ s0: 1.12, s1: 1.04 }], 810, 1100);
    let s = `<clipPath id="cL"><rect width="536" height="1920"/></clipPath><clipPath id="cR"><rect x="544" width="536" height="1920"/></clipPath>`;
    s += `<g clip-path="url(#cL)">` + cl.open + night("nbL") + flag(l, -40) + face(C.suker, { mouth: l % 30 < 15 ? "shout" : "grin", brow: 0.8 }, l, { s: 3.3, hy: 900 + 14 * Math.sin(l * 0.42), cx: 270, arms: fists(0.9 + 0.1 * Math.sin(l * 0.42)), rot: 3 * Math.sin(l * 0.21) }) + cl.close + `</g>`;
    s += `<g clip-path="url(#cR)">` + cr.open + night("nbR", "#0b6a3a", "#031a0c") + (ks >= 0 ? face(C.sen, { mouth: "grin", brow: 0.6 }, l, { s: 3.3, hy: 900 + 40 * (1 - BZ.out(rev)), cx: 810 }) : `<text x="810" y="1180" font-family="Barlow Condensed" font-weight="800" font-size="${f2(320 + 40 * Math.sin(l * 0.35))}" text-anchor="middle" fill="#f4f4f0" fill-opacity="${f2(0.3 + 0.15 * Math.sin(l * 0.35))}" transform="rotate(${f2(6 * Math.sin(l * 0.2))} 810 1080)">?</text>`) + cr.close + `</g>`;
    s += `<rect x="536" width="8" height="1920" fill="#b8f135"/>` + dust(l) + SHADE(700, 0.45);
    s += tag("CROATIA 1998", k, 270, 700, "#f4f4f0", 54) + (ks >= 0 ? tag("SENEGAL 2002", ks, 810, 700, "#f4f4f0", 54) : "");
    return s; }
  return shHook(l - kLOOP, len - kLOOP, { end: true }); }

const ORIG = (f) => `<rect width="1080" height="1920" fill="#000"/>`; // o quadro do vídeo publicado entra por cima no montar.py
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < H) { sc = shHook(f, H); tx = title(HOOKT, { size: 120, y: 330, f: 200 }); }
  else if (f < E0) sc = ORIG(f);
  else { const l = f - E0; sc = shAsk(l, N - E0); if (l >= kLOOP) tx = title(ENDT, { size: 120, y: 330, f: l - kLOOP, key: 7 }); }
  if (f < H || f >= E0) sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.2"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(`<defs>${SHADOW}</defs>` + tx);
  return svgFrame(sc + tx);
}
