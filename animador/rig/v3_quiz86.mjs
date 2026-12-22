// Football Mythos · #113 "Name Him Before the End" — LEVE (~11,5 s, quiz em loop) · México 1986.
// O nome do autor do gol NUNCA aparece (vídeo, capa, legenda). Só silhuetas chapadas: jogador azul-celeste sem rosto/nome/número, marcadores e goleiro em sombra cinza.
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Name him before the end.", "Wrong answers only."];
let SEG = [[0.05, 1.8], [2.1, 3.2]];
try { const s = JSON.parse(readFileSync("/work/animador/lote3/narr/segs.json", "utf8")).quiz86; if (s) SEG = s; } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
// marcos do vídeo (quadros)
const K = { run2: 48, cut3: 96, gk2: 144, shot1: 192, freezeA: 200, wrong: 218, loop: 254 };
export const N = 278;
export const NARR = [[0, SEG[0][1] + 0.15, 2], [SEG[1][0] - 0.1, SEG[1][1] + 0.3, K.wrong + 2]]; // trechos do wav → quadro de entrada
export const TL = { N, starts: [0, K.wrong], ends: [q(SEG[0][1]), K.wrong + 36], loopAt: N, K, NARR, silence: [K.gk2 + 30, K.gk2 + 42] };
export const FREEZE = [];
export const HOLDS = [[K.freezeA, K.wrong - 1]];
export let DOODLE = 0;
const C = castL1Plain("p113_quiz");
const lerp = (a, b, u) => a + (b - a) * u;
const YEL = "#f2c40c";
let FR = 0;
const DEFS = `<defs><filter id="silSky"><feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.71  0 0 0 0 0.93  0 0 0 1 0"/></filter>` +
  `<filter id="silGrey"><feColorMatrix type="matrix" values="0 0 0 0 0.30  0 0 0 0 0.32  0 0 0 0 0.36  0 0 0 1 0"/></filter></defs>`;
const ball = (x, y, r = 30) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
const field = (l) => { let s = `<radialGradient id="gq" cx="0.5" cy="0.3" r="0.9"><stop offset="0" stop-color="#2e3138"/><stop offset="1" stop-color="#0c0d10"/></radialGradient><rect width="1080" height="1920" fill="url(#gq)"/>`;
  s += `<path d="M-200,1920 L380,980 L700,980 L1280,1920Z" fill="#1f5a2a"/>`;
  for (let i = 0; i < 8; i++) { const y0 = 980 + Math.pow(i / 8, 1.6) * 940, y1 = 980 + Math.pow((i + 0.5) / 8, 1.6) * 940, sh = (l * 6) % 1; s += `<path d="M${f2(380 - (y0 - 980) * 0.617)},${f2(y0)} L${f2(700 + (y0 - 980) * 0.617)},${f2(y0)} L${f2(700 + (y1 - 980) * 0.617)},${f2(y1)} L${f2(380 - (y1 - 980) * 0.617)},${f2(y1)}Z" fill="#246a31" opacity="0.7"/>`; }
  // linhas do campo descendo = corrida em direção à câmera
  for (let i = 0; i < 6; i++) { const p = ((i / 6) + l * 0.018) % 1, y = 980 + Math.pow(p, 2) * 940; s += `<path d="M${f2(380 - (y - 980) * 0.617)},${f2(y)} L${f2(700 + (y - 980) * 0.617)},${f2(y)}" stroke="#f4f4f0" stroke-width="${f2(2 + 6 * p)}" opacity="${f2(0.25 * p)}"/>`; }
  return s + `<rect y="700" width="1080" height="280" fill="#16181d"/>` + Array.from({ length: 60 }, (_, i) => { const R = rng(900 + i); return `<circle cx="${f2(R() * 1080)}" cy="${f2(720 + R() * 240)}" r="${f2(8 + R() * 8)}" fill="#3a3d46" opacity="${f2(0.5 + 0.3 * Math.sin(l * 0.3 + i))}"/>`; }).join(""); };
const sky = (pose, x, y, s, flip = 1) => `<g filter="url(#silSky)" transform="translate(${f2(x)} 0) scale(${f2(flip)} 1) translate(${f2(-x)} 0)">` + who("front", pose, C.hero, x, y, s) + `</g>`;
const shadow = (M, pose, x, y, s, rot = 0, op = 0.85) => `<g filter="url(#silGrey)" opacity="${f2(op)}" transform="rotate(${f2(rot)} ${f2(x)} ${f2(y)})">` + who("front", pose, M, x, y, s) + `</g>`;
const dPose = (l) => ({ armL: [40, 20], armR: [40, 20], bob: 4 * Math.sin(l * 0.4) });
const hero = (l, x, y, s, flip = 1) => sky(runFront(l * 0.55, {}), x, y, s, flip) + ball(x + 70 * s * flip * 0.6, y - 24 * s, 40 * s);

// gancho = capa: arrancada de frente. A cada 0,5 s: arrancada → giro entre 2 sombras → push-in na bola → sombra fica para trás
function shHook(l, o = {}) { const b = Math.min(3, Math.floor(l / 12)), x = 540;
  const push = b === 2 ? 1.0 + 0.35 * BZ.io(clamp((l - 24) / 9)) : b === 3 ? 1.35 - 0.3 * BZ.io(clamp((l - 36) / 9)) : 1.0 + 0.01 * l / 12, cy = b === 2 ? 1700 : 1300;
  const c = camBlock(l, 48, [{ s0: push, s1: push }], 540, cy);
  let s = field(l);
  const d1x = b === 1 ? 290 : b === 3 ? lerp(330, -120, BZ.io(clamp((l - 36) / 10))) : 300, d2x = b === 1 ? 800 : 820;
  s += shadow(C.d1, dPose(l), d1x, 1500 + (b === 3 ? 140 * clamp((l - 36) / 10) : 0), 0.95, b === 3 ? -12 * clamp((l - 36) / 10) : 0) + shadow(C.d2, dPose(l + 7), d2x, 1480, 0.9);
  s += hero(l, x, 1890, 1.35, b === 1 && (l % 12) >= 6 ? -1 : 1);
  return c.open + s + c.close + SHADE(720, 0.5); }

function countBig(t, l) { const u = BZ.out(clamp(l / 6)); return `<g transform="translate(540 470) scale(${f2(0.6 + 0.4 * u)})" opacity="${f2(clamp(l / 3))}"><text y="120" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="360" text-anchor="middle" fill="${YEL}" fill-opacity="0.92" stroke="#0c0d10" stroke-width="14" paint-order="stroke">${t}</text></g>`; }

export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("NAME HIM BEFORE", 99, { size: 120, y: 300, maxW: 900 }) + textStatic("THE END", 0, { size: 120, y: 300 + 118, maxW: 900 }).replace(/#b8f135/gi, YEL);
  const where = (o = 1) => process.env.FM_NOTEXT ? "" : `<text x="130" y="${300 + 118 + 120}" font-family="Barlow Condensed" font-weight="700" font-size="74" fill="#f4f4f0" fill-opacity="${f2(0.85 * o)}">Mexico, 1986</text>`;
  if (f < K.run2) { sc = shHook(f); tx = title() + where(); }
  else if (f < K.cut3) { const l = f - K.run2, c = camBlock(l, 48, [{ s0: 1.05, s1: 1.15, x0: -40, x1: 60 }], 540, 1400), hx = lerp(420, 620, BZ.io(clamp(l / 40)));
    sc = c.open + field(f) + shadow(C.d2, dPose(l), lerp(760, 1180, BZ.io(clamp((l - 14) / 22))), 1560 + 4 * l, 1.05, lerp(0, 10, clamp((l - 14) / 22))) + hero(f, hx, 1880, 1.25) + c.close + SHADE(720, 0.5);
    tx = where(1).replace(/y="538"/, 'y="380"').replace(/font-size="74"/, 'font-size="96"'); }
  else if (f < K.gk2) { const l = f - K.cut3, c = camBlock(l, 48, [{ s0: 1.25, s1: 1.35 }], 540, 1500), cut = BZ.io(clamp((l - 8) / 12)), fall = clamp((l - 16) / 14);
    sc = c.open + field(f) + shadow(C.d1, { ...dPose(l), armL: [80, 0], armR: [80, 0] }, lerp(560, 260, fall), 1700 + 80 * fall, 1.05, -70 * fall, 0.85) + hero(f, lerp(700, 460, cut), 1880, 1.2, cut > 0.5 ? -1 : 1) + c.close + SHADE(720, 0.5);
    tx = countBig("3", l); }
  else if (f < K.shot1) { const l = f - K.gk2, c = camBlock(l, 48, [{ s0: 1.0, s1: 1.08 }], 540, 1200), out = BZ.io(clamp(l / 22)), feint = clamp((l - 22) / 10), dive = BZ.out(clamp((l - 26) / 10));
    let s = field(f) + `<path d="M330,1000 L330,780 L750,780 L750,1000" stroke="#c8ccd4" stroke-width="16" fill="none"/>`;
    s += shadow(C.gk, { armL: [110, 10], armR: [110, 10] }, lerp(540, 400, dive), lerp(1200, 1500, out), lerp(0.7, 1.0, out), -40 * dive, 0.9);
    s += hero(f, lerp(540, 700, feint), 1880, 1.2);
    sc = c.open + s + c.close + SHADE(720, 0.5); tx = countBig("2", l); }
  else if (f < K.wrong) { const l = Math.min(f - K.shot1, K.freezeA - K.shot1), u = clamp(l / 8), c = camBlock(l, 26, [{ s0: 1.0, s1: 1.25 }], 540, 950);
    const bulge = u >= 1 ? 1 : 0; let s = field(K.shot1) + `<g transform="translate(540 890)"><rect x="-230" y="-110" width="460" height="220" fill="#0c1a10" fill-opacity="0.4"/>`;
    for (let i = 0; i <= 10; i++) s += `<path d="M${-230 + i * 46},-110 Q${-230 + i * 46},${f2(0 + 50 * bulge)} ${-230 + i * 46},110" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.75"/>`;
    for (let j = 0; j <= 4; j++) s += `<path d="M-230,${-110 + j * 55} Q0,${f2(-110 + j * 55 - 60 * bulge)} 230,${-110 + j * 55}" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.75"/>`;
    s += `<path d="M-240,115 L-240,-120 L240,-120 L240,115" stroke="#f4f4f0" stroke-width="16" fill="none"/></g>`;
    s += shadow(C.gk, { armL: [110, 10], armR: [110, 10] }, 400, 1500, 1.0, -40, 0.9) + sky({ armL: [120, 0], armR: [40, -40] }, 720, 1900, 1.2) + ball(lerp(760, 560, u), lerp(1840, 930, u), lerp(32, 18, u));
    if (u >= 1) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.3 * clamp(1 - (f - K.shot1 - 8) / 8))}"/>`;
    sc = c.open + s + c.close + SHADE(720, 0.5); tx = countBig("1", f - K.shot1); }
  else if (f < K.loop) { const l = f - K.wrong;
    sc = `<radialGradient id="gw" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#8a2a10"/><stop offset="1" stop-color="#1a0604"/></radialGradient><rect width="1080" height="1920" fill="url(#gw)"/>` +
      `<g transform="translate(540 900) rotate(${f2(l * 1.6)})" opacity="0.22">` + Array.from({ length: 12 }, (_, i) => `<path d="M0,0 L${f2(1400 * Math.cos(i * Math.PI / 6 - 0.08))},${f2(1400 * Math.sin(i * Math.PI / 6 - 0.08))} L${f2(1400 * Math.cos(i * Math.PI / 6 + 0.08))},${f2(1400 * Math.sin(i * Math.PI / 6 + 0.08))}Z" fill="#ffb040"/>`).join("") + `</g>` +
      Array.from({ length: 24 }, (_, i) => { const R = rng(1200 + i), y = (R() * 1920 - l * (4 + R() * 6) + 3000) % 1920; return `<circle cx="${f2(R() * 1080)}" cy="${f2(y)}" r="${f2(3 + R() * 6)}" fill="#ffd080" fill-opacity="${f2(0.3 + 0.4 * R())}"/>`; }).join("");
    tx = text("WRONG", 99, l, { size: 170, y: 640, maxW: 900, style: "blur", stagger: 1 }) + text("ANSWERS", 99, l - 3, { size: 170, y: 640 + 165, maxW: 900, style: "blur", stagger: 1 }) + text("ONLY", 0, l - 7, { size: 170, y: 640 + 330, maxW: 900, style: "blur", stagger: 1 }).replace(/#b8f135/gi, YEL) +
      `<text x="540" y="1300" font-family="Barlow Condensed" font-weight="800" font-size="160" text-anchor="middle" fill="${YEL}" opacity="${f2(clamp((l - 12) / 6))}" transform="translate(0 ${f2(12 * Math.sin(l * 0.3))})">↓</text>`; }
  else { sc = shHook(f - K.loop); tx = title() + where(); }
  sc = DEFS + sc + `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
