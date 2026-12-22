// Football Mythos · #117 "Kaká Told Milan: Stop Paying Me. Why?" — PRINCIPAL (~38 s, loop) · história, segredo afetivo.
// Fatos do roteiro (volta ao Milan em 2013 com corte de salário; lesão na coxa no 1º jogo, Torino; pediu para não receber até voltar; 2 gols contra a Atalanta em jan/2014 = 100º gol pelo Milan).
// Camisa listrada rubro-negra lisa, sem escudo, sem número, sem patrocinador. Sem valores de salário na tela (não conferidos).
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Kaká told Milan: stop paying me. Why?", "2013. He comes home to Milan, after a big pay cut to return.", "But that's not the strange part. First game back, away at Torino…", "He feels his thigh go. Weeks out.", "Most players would rest… and still get paid.", "Then the club gets a call. Kaká, in tears.", "He comes back. January 2014, against Atalanta, he scores twice. Goal 100 for Milan.", "Kaká or Cristiano: who'd you rather have as a teammate?", "That call? He asked for no salary until he played again.", "All he wanted from Milan was love and support."];
export const PLAN = [[0.08, 2.9], [3.32, 7.28], [7.7, 11.0], [11.42, 13.3], [13.72, 16.13], [16.55, 19.49], [19.91, 26.18], [26.6, 29.44], [30.46, 33.3], [33.97, 36.31]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).kaka, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).kaka; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.6 * 24);
const T = { pay: 6.14, strange: 8.27, torino: 10.44, thigh: 11.95, weeks: 12.74, paid: 15.2, call: 17.35, kaka: 17.97, jan: 20.81, atalanta: 22.57, twice: 23.73, goal: 24.51, hundred: 25.04, nosal: 31.55, until: 32.37, love: 35.56 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T.nosal), silence: [q(SEG[7][1]) + 2, q(SEG[8][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(T.nosal) + 10, q(T.nosal) + 28]];
export let DOODLE = 0;
const C = castL1Plain("p117_kaka");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 3, 4, 3, 7, 8, 11, 0, 5, 99];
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
const ball = (x, y, r = 34) => `<circle cx="${f2(x)}" cy="${f2(y)}" r="${r}" fill="#f4f4f0" stroke="#111" stroke-width="${f2(Math.max(3, r * 0.17))}"/><path d="M${f2(x - r * 0.35)},${f2(y - r * 0.3)} l${f2(r * 0.35)},${f2(-r * 0.24)} l${f2(r * 0.35)},${f2(r * 0.24)} l${f2(-r * 0.15)},${f2(r * 0.4)} l${f2(-r * 0.4)},0Z" fill="#111"/>`;
// celular na mão direita levantada (pose armR [70,150]); s = escala do personagem (3.2 no close)
const phone = (x, y, s = 1, rot = 18) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${rot}) scale(${f2(s)})"><rect x="-30" y="-78" width="60" height="156" rx="12" fill="#16181e" stroke="#5a5f6a" stroke-width="4"/><rect x="-22" y="-64" width="44" height="118" rx="6" fill="#2a3a5a"/></g>`;
const scarf = (x, y, rot, l, i) => { const w = 260, sw = 10 * Math.sin(l * 0.35 + i);
  let s = `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot + sw)})">`;
  for (let k = 0; k < 8; k++) s += `<rect x="${-w / 2 + k * (w / 8)}" y="-22" width="${w / 8 + 1}" height="44" fill="${k % 2 ? "#151515" : "#c8102e"}"/>`;
  return s + `<rect x="${-w / 2}" y="-22" width="${w}" height="44" fill="none" stroke="#0a0a0a" stroke-width="4"/></g>`; };
const flash = (x, y, l, seed) => { const R = rng(seed), on = (l + Math.floor(R() * 9)) % 11 < 2; return on ? `<circle cx="${x}" cy="${y}" r="${f2(26 + R() * 20)}" fill="#fffbe8" fill-opacity="0.9"/><circle cx="${x}" cy="${y}" r="70" fill="#fffbe8" fill-opacity="0.18"/>` : ""; };
const heart = (x, y, s, op = 1) => `<path transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})" d="M0,30 C-60,-10 -50,-70 0,-40 C50,-70 60,-10 0,30Z" fill="#ff3a5a" fill-opacity="${f2(op)}" stroke="#7a0a1c" stroke-width="5"/>`;
// envelope de salário: stamp = carimbo ("SALARY" ou "NO SALARY")
function envelope(x, y, s, rot, stamp = "SALARY", st = 1, red = 0) { return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})">` +
  `<rect x="-230" y="-140" width="460" height="280" rx="14" fill="#efe3c4" stroke="#7a6a4a" stroke-width="7"/><path d="M-230,-140 L0,30 L230,-140" fill="none" stroke="#b8a678" stroke-width="7"/>` +
  `<g transform="rotate(-10) scale(${f2(1 + 0.4 * (1 - st))})" opacity="${f2(st)}"><rect x="-190" y="18" width="380" height="96" rx="10" fill="none" stroke="${red ? "#d8263a" : "#2a5a9a"}" stroke-width="9"/>` +
  `<text y="92" font-family="Barlow Condensed" font-weight="800" font-size="78" text-anchor="middle" fill="${red ? "#d8263a" : "#2a5a9a"}">${stamp}</text></g></g>`; }
const coin = (x, y, r, rot) => `<g transform="translate(${f2(x)} ${f2(y)})"><ellipse rx="${f2(r * Math.abs(Math.cos(rot)) + 4)}" ry="${r}" fill="#f2c40c" stroke="#8a6a00" stroke-width="5"/></g>`;
const desk = (id) => bg(id, "#7a4a24", "#2a1408") + Array.from({ length: 9 }, (_, i) => `<path d="M0,${200 * i + 40} Q540,${200 * i + 10} 1080,${200 * i + 60}" stroke="#5a3418" stroke-width="5" fill="none" opacity="0.5"/>`).join("");
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#c8102e", "#151515", "#f4f4f0", "#7a1424"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("") + `<path d="M0,1150 L1080,1150" stroke="#f4f4f0" stroke-width="8" opacity="0.8"/>`;
const board = (t, l, y = 1680) => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="#f4f4f0" letter-spacing="3">${t}</text></g>`; };
const shake = (k, a = 14) => (k >= 0 && k < 8 ? `translate(${f2(a * Math.sin(k * 2.7) * (1 - k / 8))} ${f2(a * 0.6 * Math.cos(k * 3.1) * (1 - k / 8))})` : "");

// Kaká em close de frente, celular na orelha. o.tears 0..1, o.push escala, o.heart 0..1
function kakaClose(l, o = {}) { const up = o.up ?? 1, S = o.s ?? 3.2, hy = o.hy ?? 760;
  const fc = { mouth: o.mouth ?? "press", brow: o.brow ?? -0.3, look: o.look ?? [4, 0], tears: o.tears ?? 0 };
  let s = face(C.ka, fc, l, { s: S, hy, rot: o.rot ?? -2, armR: [lerp(6, 70, up), lerp(-100, 150, up)], handR: "open" });
  if (up > 0.6) s += phone(lerp(900, 800, up), lerp(1250, 930, up) + (hy - 760), S / 3.2, 18);
  if (o.heart) s += glow(540, hy + 600, 260, 220, 0.5 * o.heart, "#ff6a7a", "ht") + heart(540, hy + 600, 1.4 + 0.12 * Math.sin(l * 0.4), o.heart);
  return s; }

// ---------- 0 · gancho = capa: Kaká com o celular. A cada 0,5 s: celular → olhos marejados → push-in → coração no peito ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (end) { const u = BZ.io(clamp(l / 16)), z = 1.0 + 0.2 * (1 - BZ.io(clamp(l / len))), c = camBlock(l, len, [{ s0: z, s1: z }], 540, 900);
    return c.open + bg("bgH", "#6e1222", "#16030a") + glow(540, 900, 560, 520, 0.45, "#ffb070", "h") + kakaClose(l, { up: BZ.out(clamp((l - 10) / 14)), tears: 0.6 * (1 - u), mouth: "press", brow: -0.4 }) + dust(l, 12) + c.close + SHADE(700, 0.4); }
  const b = Math.min(4, Math.floor(l / 12)), up = 1, tears = b >= 1 ? Math.min(0.85, 0.85 * clamp((l - 12) / 8)) : 0;
  const push = b < 2 ? 1.0 + 0.06 * BZ.io(clamp(l / 24)) : b === 2 ? 1.06 + 0.24 * BZ.io(clamp((l - 24) / 10)) : b === 3 ? 1.3 - 0.22 * BZ.io(clamp((l - 36) / 10)) : 1.08 + 0.14 * BZ.io(clamp((l - 48) / Math.max(1, len - 48))), cy = b === 2 ? 860 : 900;
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, cy);
  let s = bg("bgH", "#6e1222", "#16030a") + glow(540, 900, 560, 520, 0.45, "#ffb070", "h");
  s += kakaClose(l, { up, tears, brow: b >= 1 ? -0.7 : -0.3, mouth: b >= 1 ? "wobble" : "press", heart: b >= 3 ? BZ.out(clamp((l - 36) / 8)) : 0, look: b >= 4 ? [0, 6 * clamp((l - 48) / 10)] : [4, 0] });
  return c.open + s + dust(l, 12) + c.close + SHADE(700, 0.4); }

// ---------- 1 · 2013, volta para casa: torcida com cachecóis e flashes → contracheque com o valor riscado ----------
function shHome(l, len, kc) {
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08, x0: -16, x1: 16 }], 540, 1300);
    let s = bg("bgA", "#2a3a5a", "#070a14") + `<rect y="1240" width="1080" height="680" fill="#3a3d44"/><rect y="1240" width="1080" height="10" fill="#f2c40c" opacity="0.6"/>`;
    s += crowd(-20, 1100, 1120, 300, ["#c8102e", "#151515", "#f4f4f0"], 40, FR, 0.9, 10, 22);
    s += whoV("front", { armL: [40, 20], armR: [130, 10], handR: "open", face: { mouth: "smile", brow: 0.4, look: [0, -2] } }, C.kaT, 540, 1980, 1.35);
    for (let i = 0; i < 4; i++) s += scarf([110, 300, 780, 970][i], 1110 + 30 * (i % 2), i % 2 ? -14 : 12, l, i);
    for (let i = 0; i < 6; i++) { const R = rng(90 + i); s += flash(f2(80 + R() * 920), f2(1000 + R() * 240), l, 300 + i); }
    return c.open + s + c.close + SHADE(720, 0.4) + tag("BACK HOME", l - 6, 1720); }
  const k = l - kc, ln = len - kc, kP = q(T.pay) - (S.home + kc), strike = clamp((k - kP) / 8), c = camBlock(k, ln, [{ s0: 1.0, s1: 1.12 }], 540, 1080);
  let s = desk("bgP") + `<g transform="translate(540 1080) rotate(-4)"><rect x="-340" y="-420" width="680" height="840" fill="#fbf8ef" stroke="#a89a7a" stroke-width="6"/>` +
    `<text x="-280" y="-320" font-family="Barlow Condensed" font-weight="800" font-size="72" fill="#1a1a1a">PAYSLIP</text><text x="-280" y="-250" font-family="Barlow Condensed" font-size="44" fill="#6a6a6a">A.C. · 2013–14</text>` +
    [0, 1, 2, 3].map((i) => `<rect x="-280" y="${-170 + i * 70}" width="${300 + 60 * (i % 2)}" height="20" rx="6" fill="#d8d2c2"/>`).join("") +
    `<text x="-280" y="210" font-family="Barlow Condensed" font-weight="800" font-size="64" fill="#1a1a1a">SALARY</text><rect x="-40" y="160" width="320" height="64" rx="8" fill="#e8e2d2"/>` +
    `<path d="M-60,${f2(196)} L${f2(-60 + 360 * BZ.out(strike))},${f2(196 - 30 * BZ.out(strike))}" stroke="#d8263a" stroke-width="16" stroke-linecap="round"/>` +
    `<text x="120" y="330" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#d8263a" opacity="${f2(clamp((k - kP - 6) / 6))}">PAY CUT ↓</text></g>`;
  return c.open + s + c.close; }

// ---------- 2 · primeiro jogo, fora, contra o Torino: Kaká correndo de frente ----------
function shFirst(l, len, kc) { const close = l >= kc, k = close ? l - kc : l, c = close ? camBlock(k, len - kc, [{ s0: 1.6, s1: 1.7 }], 540, 1300) : camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1400);
  let s = pitch(close ? "bgF2" : "bgF", ["#140a2a", "#5a3a8a"], ["#7a1a2a", "#f4f4f0", "#3a1010", "#a8a8a8"]);
  s += whoV("front", runFront(l * 0.45, { face: { mouth: "press", brow: 0.6 } }), C.ka, 540 + 30 * Math.sin(l * 0.05), 1900, 1.2) + ball(600, 1880, 30);
  return c.open + s + c.close + SHADE(720, 0.4) + (close ? board("AWAY · TORINO", k - 2, 1700) : tag("FIRST GAME", l - 6, 1720)); }

// ---------- 3 · a coxa: para, segura a perna, careta; tremor → calendário arrancando folhas ----------
function shInjury(l, len, kc) { const kT = q(T.thigh) - S.inj;
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.25, s1: 1.4 }], 540, 1450), hurt = l >= kT;
    let s = pitch("bgI", ["#140a2a", "#5a3a8a"], ["#7a1a2a", "#f4f4f0", "#3a1010", "#a8a8a8"]);
    if (hurt) s += glow(470, 1640, 140, 120, 0.7 * (0.6 + 0.4 * Math.sin(l * 0.8)), "#ff2a2a", "th");
    s += whoV("front", hurt ? { armL: [10, 40], armR: [10, 40], handL: "open", handR: "open", headRot: -8, face: { mouth: "shout", brow: -0.9, eyes: "closed" } } : runFront(l * 0.45, { face: { mouth: "press", brow: 0.6 } }), C.ka, 540, 1900, 1.2);
    return `<g transform="${shake(l - kT)}">` + c.open + s + c.close + `</g>` + SHADE(720, 0.4) + (hurt ? tag("INJURED", l - kT - 2, 1720, "#ff8a8a") : ""); }
  const k = l - kc, ln = len - kc, c = camBlock(k, ln, [{ s0: 1.0, s1: 1.1 }], 540, 1000), torn = Math.floor(k / 4);
  let s = bg("bgC", "#3a4a6a", "#0a0e18") + `<g transform="translate(540 1000)"><rect x="-300" y="-320" width="600" height="640" rx="20" fill="#f4f4f0" stroke="#2a2d34" stroke-width="8"/><rect x="-300" y="-320" width="600" height="120" rx="20" fill="#c8102e"/>` +
    `<text y="-232" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#fff">SEPTEMBER</text><text y="130" font-family="Barlow Condensed" font-weight="800" font-size="300" text-anchor="middle" fill="#1a1a1a">${1 + torn * 3}</text></g>`;
  for (let p = 0; p < torn; p++) { const a = (k - p * 4) * 1.0, R = rng(40 + p); s += `<g transform="translate(${f2(540 + a * (14 + R() * 10) * (p % 2 ? 1 : -1))} ${f2(860 - a * 10 + a * a * 0.9)}) rotate(${f2(a * 7 * (p % 2 ? 1 : -1))})"><rect x="-200" y="-150" width="400" height="300" fill="#f4f4f0" stroke="#9a9aa0" stroke-width="5" opacity="${f2(clamp(1 - a / 30))}"/></g>`; }
  return c.open + s + c.close + tag("WEEKS OUT", k - 4, 1720); }

// ---------- 4 · ainda recebendo? envelope de salário chega na mesa, moedas ----------
function shPaid(l, len) { const c = camBlock(l, len, [{ s0: 1.0, s1: 1.14 }], 540, 1050), u = BZ.out(clamp(l / 14));
  let s = desk("bgE") + envelope(540, lerp(-300, 1050, u), 1.3, lerp(-20, -4, u), "SALARY", clamp((l - 14) / 6));
  for (let i = 0; i < 9; i++) { const R = rng(70 + i), t0 = 16 + i * 3, a = l - t0; if (a < 0) continue; const y = Math.min(1500 + R() * 120, 700 + a * a * 2.2);
    s += coin(200 + R() * 680, y, 34, a * 0.5 + i); }
  return c.open + s + c.close + tag("STILL PAID?", l - 8, 1720, YEL); }

// ---------- 5 · a ligação: dirigente no escritório atende → Kaká ao telefone, chorando ----------
function shCall(l, len, kc) {
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.12 }], 540, 1000), ring = (l % 8) < 4;
    let s = bg("bgO", "#3a3d44", "#0c0d10") + `<rect x="120" y="300" width="840" height="560" fill="#1a2a44" stroke="#5a5f6a" stroke-width="10"/><rect x="120" y="580" width="840" height="10" fill="#5a5f6a"/><rect x="535" y="300" width="10" height="560" fill="#5a5f6a"/>`;
    s += whoV("front", { armL: [6, -100], armR: [70, 150], handR: "open", face: { mouth: l > 10 ? "o" : "press", brow: l > 10 ? 1.0 : 0.2, look: [-4, 0] } }, C.dir, 540, 1000 + 700 * 1.9, 1.9, { close: true });
    s += phone(738, 975, 0.6, 18) + `<rect y="1520" width="1080" height="400" fill="#4a2e18"/>`;
    if (ring) s += `<g stroke="#f2c40c" stroke-width="8" fill="none"><path d="M840,880 q30,-20 30,-50"/><path d="M870,900 q50,-30 50,-80"/></g>`;
    return c.open + s + c.close + SHADE(720, 0.4); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.1, s1: 1.22 }], 540, 900);
  return c.open + bg("bgT", "#1a2a5a", "#04060e") + glow(540, 900, 520, 480, 0.35, "#8ab0ff", "t") + kakaClose(l, { tears: 0.95, brow: -0.9, mouth: "wobble", look: [0, 4] }) + c.close + SHADE(700, 0.4) + tag("IN TEARS", k - 4, 1720, "#9ac8ff"); }

// ---------- 6 · a volta: jan/2014 x Atalanta, dois gols, o gol 100 → comemora apontando para o céu ----------
const GX = 540, GY = 760;
function goalNet(bulge = 0) { let s = `<g transform="translate(${GX} ${GY})"><rect x="-330" y="-150" width="660" height="300" fill="#0c1a10" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${-330 + i * 55},-150 Q${-330 + i * 55},${f2(-10 + 40 * bulge)} ${-330 + i * 55},150" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  for (let j = 0; j <= 5; j++) s += `<path d="M-330,${-150 + j * 60} Q0,${f2(-150 + j * 60 - 50 * bulge)} 330,${-150 + j * 60}" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  return s + `<path d="M-340,160 L-340,-160 L340,-160 L340,160" stroke="#f4f4f0" stroke-width="22" fill="none"/></g>`; }
function shot(l, len, o) { const kick = o.kick ?? 10, fly = o.fly ?? 14, u = clamp((l - kick) / fly), c = camBlock(l, len, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06 }], 540, o.cy ?? 1100);
  let s = pitch(o.id, ["#0b1a3a", "#2a4a8a"]) + `<rect y="1150" width="1080" height="770" fill="#2a8a3a" opacity="0"/>` + goalNet(u >= 1 ? Math.exp(-(l - kick - fly) / 10) * Math.abs(Math.cos((l - kick - fly) * 0.5)) : 0);
  s += `<path d="M0,700 L1080,700" stroke="#f4f4f0" stroke-width="6" opacity="0.6"/>`;
  const bx = lerp(o.bx ?? 620, o.tx ?? 400, u), by = lerp(1820, GY + 60, u) - 260 * Math.sin(Math.PI * u) * (o.arc ?? 0.6), br = lerp(30, 16, u);
  s += whoV("front", l < kick - 4 ? runFront(l * 0.45, { face: { mouth: "press", brow: 0.6 } }) : l < kick ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, C.ka, 540, 1900, 1.15);
  s += ball(bx, by, f2(br));
  if (u >= 1) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.35 * clamp(1 - (l - kick - fly) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.4); }
function shHundred(l, len) { const kA = q(T.atalanta) - S.hun, kG = q(T.goal) - S.hun - 4;
  if (l < kA) return shot(l, kA, { id: "bgG1", kick: Math.max(14, kA - 18), fly: 12, tx: 380, s0: 1.0, s1: 1.05 }) + board("JAN 2014", l - 4, 1700);
  if (l < kG) { const k = l - kA, ln = kG - kA, h = Math.floor(ln / 2), two = k >= h, kk = two ? k - h : k;
    return shot(kk, two ? ln - h : h, { id: two ? "bgG3" : "bgG2", kick: 4, fly: 10, tx: two ? 720 : 360, bx: two ? 460 : 640, s0: two ? 1.35 : 1.15, s1: two ? 1.4 : 1.2, cy: two ? 1000 : 1150, arc: two ? 0.9 : 0.5 }) + board(two ? "GOAL 2 · VS ATALANTA" : "GOAL 1 · VS ATALANTA", kk - 1, 1700); }
  const k = l - kG, ln = len - kG, c = camBlock(k, ln, [{ s0: 1.0, s1: 1.1 }], 540, 1200), cnt = Math.round(lerp(98, 100, clamp((k - 4) / 10)));
  let s = pitch("bgG4", ["#0b1a3a", "#2a4a8a"]);
  s += whoV("front", { armL: [168, 4], armR: [168, 4], handL: "point", handR: "point", face: { look: [0, -8], mouth: "smile", brow: 0.6 } }, C.ka, 540, 1900, 1.25);
  const u = BZ.out(clamp((k - 2) / 8));
  s += `<g transform="translate(540 1500) scale(${f2(0.7 + 0.3 * u)})" opacity="${f2(u)}"><text y="80" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="320" text-anchor="middle" fill="${YEL}" stroke="#151515" stroke-width="12" paint-order="stroke">${cnt}</text></g>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

// ---------- 7 · duelo: Kaká × silhueta da camisa 7 ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.65 : 1.0, s1: sw ? 1.75 : 1.1, x0: sw ? 30 : -40, x1: sw ? -30 : 40 }], 540, sw ? 1000 : 1100);
  let s = `<rect width="540" height="1920" fill="#7a1424"/><rect x="540" width="540" height="1920" fill="#14161c"/>` + glow(270, 1000, 300, 400, 0.4, "#ffb070", "dl") + glow(810, 1000, 300, 400, 0.3, "#8ab0ff", "dr");
  s += whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "smile", brow: 0.3, look: [6, 0] } }, C.ka, 270, 1980, 1.3);
  s += `<g filter="url(#silDark)">` + who("back", { armL: [20, 10], armR: [20, 10] }, C.cr, 810, 1980, 1.3) + `</g><text x="810" y="1360" font-family="Barlow Condensed" font-weight="800" font-size="200" text-anchor="middle" fill="none" stroke="#f4f4f0" stroke-width="6">7</text>`;
  s += `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  const p = sw ? 1 + 0.06 * Math.exp(-(l - kc) / 5) : 1;
  return c.open + s + c.close + `<g transform="translate(540 1700) scale(${f2(p)}) translate(-540 -1700)">` + tag("OR", l - 4, 1700, YEL) + `</g>`; }

// ---------- 8 · a ligação era isto: empurra o envelope de volta → zoom: NO SALARY (hold) ----------
function shPayoff(l, len) { const kN = q(T.nosal) - S.pay, kU = kN + 22;
  if (l < kN) { const c = camBlock(l, kN, [{ s0: 1.0, s1: 1.06 }], 540, 1100), u = BZ.io(clamp((l - 6) / 14));
    let s = bg("bgQ", "#4a2a18", "#120804") + `<rect y="1380" width="1080" height="540" fill="#5a3418"/>`;
    s += whoV("front", { armL: [40, 20], armR: [40, 20], face: { mouth: "press", brow: -0.2, look: [0, 6] } }, C.kaT, 540, 880 + 700 * 1.9, 1.9, { close: true });
    s += `<rect y="1520" width="1080" height="400" fill="#6a3e1e"/>` + envelope(540, lerp(1700, 1560, u), lerp(0.9, 0.7, u), lerp(4, -6, u), "SALARY", 1);
    return c.open + s + c.close + SHADE(720, 0.3); }
  const k = l - kN, z = BZ.out(clamp(k / 8)), st = BZ.out(clamp((k - 4) / 6)), hz = k > 28 ? BZ.io(clamp((k - 28) / Math.max(1, len - kN - 28))) : 0, c = camBlock(k, len - kN, [{ s0: 1.0 + 0.16 * hz, s1: 1.0 + 0.16 * hz, x0: 0, x1: 0 }], 540, 1000);
  let s = desk("bgQ2") + glow(540, 1000, 520, 400, 0.35, "#ffd98a", "q") + envelope(540, 1000, lerp(1.0, 1.55, z), -4, "SALARY", 1 - st);
  s += `<g transform="translate(540 1000) scale(${f2(lerp(1.0, 1.55, z))}) rotate(-4)">` + `<g transform="rotate(-10) scale(${f2(1 + 0.5 * (1 - st))})" opacity="${f2(st)}"><rect x="-230" y="18" width="460" height="96" rx="10" fill="none" stroke="#d8263a" stroke-width="10"/><text y="92" font-family="Barlow Condensed" font-weight="800" font-size="80" text-anchor="middle" fill="#d8263a">NO SALARY</text></g></g>`;
  if (k > kU - kN) s += `<rect width="1080" height="1920" fill="#000" fill-opacity="0"/>`;
  return c.open + s + c.close; }

// ---------- 9 · "love and support": coração no peito → volta ao quadro 0 (loop) ----------
function shLove(l, len) { const kE = len - 34;
  if (l < kE) { const c = camBlock(l, kE, [{ s0: 1.08, s1: 1.32 }], 540, 900);
    return c.open + bg("bgL", "#6e1222", "#16030a") + glow(540, 900, 560, 520, 0.5, "#ffb070", "lv") + kakaClose(l, { up: 0, tears: 0.3, mouth: "smile", brow: 0.2, look: [0, 0], heart: BZ.out(clamp((l - 4) / 10)) }) + dust(l, 14) + c.close + SHADE(700, 0.4); }
  return shHook(l - kE, 34, { end: true }); }

const S = { home: q(SEG[1][0]) - 2, first: q(SEG[2][0]) - 2, inj: q(SEG[3][0]) - 2, paid: q(SEG[4][0]) - 2, call: q(SEG[5][0]) - 2, hun: q(SEG[6][0]) - 2, duel: q(SEG[7][0]) - 2, pay: q(SEG[8][0]) - 2, love: q(SEG[9][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.home) { sc = shHook(f, S.home); tx = textStatic("STOP PAYING", 1, { size: 124, y: 330, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("ME. WHY?", 99, { size: 124, y: 330 + 120, maxW: 900 }); }
  else if (f < S.first) sc = shHome(f - S.home, S.first - S.home, Math.round((S.first - S.home) * 0.5));
  else if (f < S.inj) sc = shFirst(f - S.first, S.inj - S.first, q(T.torino) - S.first - 6);
  else if (f < S.paid) sc = shInjury(f - S.inj, S.paid - S.inj, q(T.weeks) - S.inj - 3);
  else if (f < S.call) sc = shPaid(f - S.paid, S.call - S.paid);
  else if (f < S.hun) sc = shCall(f - S.call, S.hun - S.call, q(T.kaka) - S.call - 3);
  else if (f < S.duel) sc = shHundred(f - S.hun, S.duel - S.hun);
  else if (f < S.pay) sc = shDuel(f - S.duel, S.pay - S.duel);
  else if (f < S.love) sc = shPayoff(f - S.pay, S.love - S.pay);
  else sc = shLove(f - S.love, N - S.love);
  if (f >= S.home && f < S.love) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.love) { const l = f - S.love, kE = N - S.love - 34;
    tx += l < kE ? text("ONLY LOVE.", 1, l, { size: 140, y: 360, maxW: 900, style: "blur", stagger: 1 }) : textStatic("STOP PAYING", 1, { size: 124, y: 330, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("ME. WHY?", 99, { size: 124, y: 330 + 120, maxW: 900 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
