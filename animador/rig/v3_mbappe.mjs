// Football Mythos · #62 "His little brother invented this celebration." — LEVE (~18,7 s, loop)
// Os braços cruzados do Mbappé: o irmão mais novo, Ethan, fez o gesto comemorando um gol num videogame de futebol e sugeriu que Kylian usasse
// (contado pelo próprio Kylian). Sem clube, data ou jogo exato. Camisa azul-marinho lisa com o 10, sem escudo. v1 (18/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights, confetti } from "./fm2.mjs";
import { castL1Plain } from "./casts_lote1.mjs";
import { SKIN } from "./chars.mjs";

export const TXT0 = ["His little brother invented this celebration.", "Millions of kids now copy it.", "But it didn't start on a pitch. It started on a couch.", "Playing a football game, his younger brother scored, and crossed his arms.", "He told Kylian to use it for real. So he did.", "Coolest celebration today… agree or not?"];
export const PLAN = [[0.08, 2.66], [2.98, 4.76], [5.08, 7.94], [8.26, 12.1], [12.42, 14.89], [15.51, 18.07]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).mbappe, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).mbappe; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.6 * 24);
const T_COUCH = 6.57, T_SCORED = 10.25, T_REAL = 13.79;
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(SEG[4][1]) + 2, silence: [q(SEG[4][1]) + 2, q(SEG[5][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[S0END() + 40, N - 18]];
function S0END() { return q(QA) - 4; }
export let DOODLE = 0;
const C = castL1Plain("p62_mbappe");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", NAVY = "#1d2c66", SK = SKIN.negra, SKC = SKIN.clara, SKM = SKIN.media;

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 16, col = "#e8f0ff") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(6200 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 4, 7, 5, 4, 99];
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

// braços cruzados sobre o peito: antebraços em X (manga da camisa + pele + mão fechada), peça de apoio = manga por cima do ombro
// cotovelo = onde o braço nativo ([6,-100]) termina na cintura; o antebraço sobe do cotovelo e cruza no peito baixo.
// Peça de apoio: o círculo do cotovelo cobre o punho nativo, então só se vê um braço por lado.
function crossed(F, u, sk) { if (u <= 0) return ""; const k = F.k, cx = F.cx, a = BZ.out(clamp(u));
  const ex = 258 * k, ey = F.hy + 860 * k, yc = F.hy + 650 * k;
  const elb = (sg) => `<circle cx="${f2(cx + sg * ex)}" cy="${f2(ey)}" r="${f2(64 * k)}" fill="${sk.base}" stroke="${sk.line}" stroke-width="${f2(9 * k)}"/>`;
  const arm = (sg) => { const x0 = cx + sg * ex, y0 = ey, x1 = cx - sg * lerp(-ex + 10 * k, 235 * k, a), y1 = lerp(ey - 10 * k, yc, a);
    return `<path d="M${f2(x0)},${f2(y0)} L${f2(x1)},${f2(y1)}" stroke="${sk.line}" stroke-width="${f2(122 * k)}" stroke-linecap="round"/><path d="M${f2(x0)},${f2(y0)} L${f2(x1)},${f2(y1)}" stroke="${sk.base}" stroke-width="${f2(104 * k)}" stroke-linecap="round"/>` +
      `<path d="M${f2(lerp(x0, x1, 0.35))},${f2(lerp(y0, y1, 0.35) + 30 * k)} L${f2(lerp(x0, x1, 0.8))},${f2(lerp(y0, y1, 0.8) + 30 * k)}" stroke="${sk.sh}" stroke-width="${f2(22 * k)}" stroke-linecap="round" stroke-opacity="0.6"/>` +
      `<ellipse cx="${f2(x1)}" cy="${f2(y1)}" rx="${f2(58 * k)}" ry="${f2(54 * k)}" fill="${sk.base}" stroke="${sk.line}" stroke-width="${f2(9 * k)}"/>`; };
  // braço de baixo (esquerdo do personagem) primeiro, o de cima depois
  return elb(1) + elb(-1) + arm(1) + elb(-1) + arm(-1); }
// Mbappé de braços cruzados (gancho e loop)
function mbappePose(l, u, o = {}) { const F = face(C.mbappe, { mouth: o.mouth ?? "smile", brow: o.brow ?? 0.2, look: o.look ?? [0, 0] }, l, { s: o.s ?? 3.3, hy: o.hy ?? 860, cx: o.cx });
  return F.svg + crossed(F, u, SK, NAVY); }

// ---------- 0 · gancho = capa: Mbappé de frente, braços cruzados. Push-in (0) → cruza (0,5 s) → sorriso (1 s) → sobrancelha (1,5 s) → close dos braços (2 s) ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 48) { const k = l - 48, c = camBlock(k, len - 48, [{ s0: 1.6, s1: 1.7 }], 540, 1460);
    return c.open + cool("bgH2") + glow(540, 1300, 520, 400, 0.4, "#ffffff", "h2") + mbappePose(l, 1, { mouth: "grin", brow: 0.5 }) + dust(l) + c.close + SHADE(700, 0.4) + tag("THE POSE", k - 2, 1720, LIME); }
  // fim: 30 quadros em punch-in (1,16) → corte para o enquadramento do quadro 0 → descruza os braços nos últimos quadros (loop)
  const tail = end ? clamp((l - (len - 18)) / 13) : 0;
  const push = end ? (l < 30 ? 1.55 + 0.05 * clamp(l / 30) : 1.06 - 0.04 * clamp((l - 30) / (len - 30))) : 1.02 + 0.04 * clamp(l / 48);
  const c = camBlock(l, len, [{ s0: push, s1: push, x0: 5 * Math.sin(l * 0.13), x1: 5 * Math.sin(l * 0.13) }], 540, end && l < 30 ? 1380 : 1100);
  const u = end ? 1 - tail : clamp((l - 10) / 10);
  const mouth = end ? (tail > 0.5 ? "press" : (l % 40 < 20 ? "grin" : "smile")) : (l >= 24 ? "grin" : "press");
  const brow = end ? lerp(0.8, 0.1, tail) + 0.15 * Math.sin(l * 0.18) : (l >= 36 ? 0.8 : 0.1);
  return c.open + cool("bgH") + glow(540, 900, 560, 560, 0.45, "#ffffff", "h") + mbappePose(l, u, { mouth, brow, look: [end ? 8 * Math.sin(l * 0.09) * (1 - tail) : 0, (end ? 1 - tail : l >= 36) ? -4 : 0] }) + dust(l) + c.close + SHADE(700, 0.4); }

// ---------- 1 · milhões de crianças copiando: três crianças cruzando os braços, uma após a outra ----------
function shKids(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.08 }], 540, 1150), ks = [C.k1, C.k2, C.k3], sk = [SKC, SKM, SK], sl = ["#f2c400", NAVY, "#efe6d2"];
  let s = cool("bgK") + `<rect y="1450" width="1080" height="470" fill="#3a9a40"/>` + glow(540, 1000, 560, 500, 0.35, "#ffffff", "k");
  [220, 540, 860].forEach((x, i) => { const u = clamp((l - i * 9) / 8), j = Math.abs(Math.sin(l * 0.2 + i));
    const F = face(ks[i], { mouth: u > 0.5 ? "grin" : "smile", brow: 0.4 }, l, { s: 1.45, hy: 1060 + i % 2 * 40 - 8 * j, cx: x });
    s += F.svg + crossed(F, u, sk[i], sl[i]); });
  return c.open + s + c.close + SHADE(700, 0.4) + tag("MILLIONS COPY IT", l - 4, 1760, LIME); }

// ---------- 2 · não começou no gramado (campo vazio com "?") → começou no sofá (os dois irmãos com os controles) ----------
function sofa(l, o = {}) { let s = `<rect width="1080" height="1920" fill="#2a1a3a"/>` + glow(540, 760, 520, 360, 0.55, "#6ab0ff", "tv") + `<rect x="0" y="1180" width="1080" height="740" fill="#3a2418"/>`;
  s += `<rect x="60" y="1040" width="960" height="380" rx="70" fill="#8a3a2a"/><rect x="60" y="900" width="960" height="220" rx="70" fill="#a24a36"/>`;
  return s; }
const pad = (x, y, s, rot) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${s})"><path d="M-70,-30 Q0,-50 70,-30 Q100,0 80,40 Q60,60 40,30 L-40,30 Q-60,60 -80,40 Q-100,0 -70,-30 Z" fill="#2a2d34" stroke="#0b0d14" stroke-width="6"/><circle cx="40" cy="-6" r="10" fill="${LIME}"/><circle cx="-40" cy="-6" r="10" fill="#e0261c"/></g>`;
function shCouch(l, len, kC) {
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.06, s1: 1.0 }], 540, 1100), u = BZ.out(clamp((l - 6) / 8));
    let s = `<rect width="1080" height="1920" fill="#16307a"/>` + `<rect y="700" width="1080" height="1220" fill="#2f8a3a"/>` + Array.from({ length: 7 }, (_, i) => `<rect y="${f2(600 + ((i * 200 + l * 3) % 1400))}" width="1080" height="100" fill="#3a9a40" fill-opacity="0.6"/>`).join("") + `<ellipse cx="540" cy="1200" rx="300" ry="90" fill="none" stroke="#f4f4f0" stroke-width="10"/>`;
    s += `<text transform="rotate(${f2(6 * Math.sin(l * 0.22))} 540 1100)" x="540" y="${f2(1200 - 40 * u + 10 * Math.sin(l * 0.3))}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(420 * (0.7 + 0.3 * u))}" text-anchor="middle" fill="#f4f4f0" fill-opacity="${f2(u)}">?</text>`;
    return c.open + s + c.close + SHADE(700, 0.4) + tag("NOT ON A PITCH", l - 2, 1720); }
  const k = l - kC, c = camBlock(k, len - kC, [{ s0: 1.0, s1: 1.08 }], 540, 1150), b = Math.sin(k * 0.6);
  const K = face(C.mbappeT, { mouth: "smile", brow: 0.3, look: [10, -4] }, l, { s: 1.9, hy: 820, cx: 330 });
  const E = face(C.ethan, { mouth: "press", brow: 0.6, look: [-6, -4] }, l, { s: 1.6, hy: 920, cx: 760 });
  return c.open + sofa(l) + K.svg + E.svg + pad(330 + 4 * b, 1380, 1.4, -6) + pad(760 - 4 * b, 1400, 1.2, 8) + c.close + SHADE(700, 0.4) + tag("A COUCH?", k - 2, 1720, LIME); }

// ---------- 3 · a tela do jogo: gol → o caçula cruza os braços ----------
function shGame(l, len, kS) {
  if (l < kS) { const c = camBlock(l, kS, [{ s0: 1.0, s1: 1.1 }], 540, 1050), u = clamp((l - 6) / (kS - 10));
    let s = `<rect width="1080" height="1920" fill="#06080e"/><rect x="60" y="560" width="960" height="900" rx="30" fill="#111520" stroke="#2a3040" stroke-width="16"/><clipPath id="tvC"><rect x="76" y="576" width="928" height="868" rx="20"/></clipPath><g clip-path="url(#tvC)">`;
    s += `<rect x="76" y="576" width="928" height="868" fill="#2fa04a"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${76 + i * 120}" y="576" width="60" height="868" fill="#3ab456"/>`).join("") + `<rect x="420" y="600" width="240" height="90" fill="none" stroke="#f4f4f0" stroke-width="8"/>`;
    for (let i = 0; i < 5; i++) { const R = rng(70 + i); s += `<circle cx="${f2(200 + R() * 680 + 20 * Math.sin(l * 0.2 + i))}" cy="${f2(800 + R() * 500)}" r="22" fill="${i % 2 ? "#e0261c" : "#2a5ad0"}"/>`; }
    s += `<circle cx="${f2(lerp(540, 540, u))}" cy="${f2(lerp(1300, 640, u))}" r="${f2(lerp(18, 10, u))}" fill="#fff"/>`;
    if (l > kS - 6) s += `<text x="540" y="1060" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="200" text-anchor="middle" fill="${LIME}">GOAL!</text>`;
    s += `</g>` + glow(540, 1000, 560, 500, 0.15, "#6ab0ff", "g");
    return c.open + s + c.close + SHADE(700, 0.4) + tag("A FOOTBALL GAME", l - 2, 1720); }
  const k = l - kS, c = camBlock(k, len - kS, [{ s0: 1.05, s1: 1.15 }], 540, 1050), u = clamp((k - 4) / 10);
  const E = face(C.ethan, { mouth: u > 0.5 ? "grin" : "o", brow: 0.8 }, l, { s: 3.0, hy: 860 });
  return c.open + sofa(l) + E.svg + crossed(E, u, SK, "#efe6d2") + c.close + SHADE(700, 0.4) + tag("HIS LITTLE BROTHER", k - 2, 1720, LIME); }

// ---------- 4 · "use it for real" (o caçula fala, o Kylian ouve) → o estádio: Mbappé repete o gesto ----------
function shReal(l, len, kR) {
  if (l < kR) { const c = camBlock(l, kR, [{ s0: 1.04, s1: 1.1 }], 540, 1100);
    const E = face(C.ethan, { mouth: (l % 8) < 4 ? "o" : "smile", brow: 0.6, look: [-8, 0] }, l, { s: 2.2, hy: 900, cx: 760 });
    const K = face(C.mbappeT, { mouth: "smile", brow: 0.5, look: [10, 0] }, l, { s: 2.4, hy: 780, cx: 300 });
    return c.open + sofa(l) + K.svg + E.svg + c.close + SHADE(700, 0.4); }
  const k = l - kR, c = camBlock(k, len - kR, [{ s0: 1.0, s1: 1.08 }], 540, 1100), u = clamp((k - 2) / 8);
  let s = `<radialGradient id="nbS" cx="0.5" cy="0.38" r="0.85"><stop offset="0" stop-color="#2a3a7a"/><stop offset="1" stop-color="#05060e"/></radialGradient><rect width="1080" height="1920" fill="url(#nbS)"/>` + crowd(-20, 480, 1120, 680, [NAVY, "#f4f4f0", "#d0213a", LIME], 62, l, 1.4, 10, 28) + floodlights(l, 380, 4, 0.9);
  s += mbappePose(l, u, { mouth: "smile", brow: 0.6, hy: 900, s: 3.0 }) + confetti(l, ["#f4f4f0", "#d0213a", "#2a5ad0"], 62, 50, 0.8);
  return c.open + s + c.close + SHADE(700, 0.4) + tag("FOR REAL", k - 2, 1720, LIME); }

const S = { kids: q(SEG[1][0]) - 2, couch: q(SEG[2][0]) - 2, game: q(SEG[3][0]) - 2, real: q(SEG[4][0]) - 2, end: q(QA) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.kids) { sc = shHook(f, S.kids); if (f < 48) tx = textStatic("WHO INVENTED", 99, { size: 120, y: 370, maxW: 900 }) + textStatic("MBAPPÉ'S POSE?", 1, { size: 120, y: 370 + 114, maxW: 900 }); }
  else if (f < S.couch) sc = shKids(f - S.kids, S.couch - S.kids);
  else if (f < S.game) sc = shCouch(f - S.couch, S.game - S.couch, q(T_COUCH) - S.couch);
  else if (f < S.real) sc = shGame(f - S.game, S.real - S.game, q(T_SCORED) - S.game);
  else if (f < S.end) sc = shReal(f - S.real, S.end - S.real, q(T_REAL) - S.real);
  else { const l = f - S.end; sc = shHook(l, N - S.end, { end: true }); }   // volta ao quadro 0 (loop)
  if (f < S.end && f >= S.kids) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.end) { const l = f - S.end; tx += text("COOLEST|TODAY?", 1, l, { size: 130, y: 370, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.13"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
