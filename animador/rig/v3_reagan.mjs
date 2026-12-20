// Football Mythos · #108 "Why was Ronaldo named after a US president?" — PRINCIPAL (~43 s, loop) · 5 fatos, Reagan como payoff final.
// Fatos conferidos pelo roteirista (GQ 2016, relato da mãe 2009, Reuters, CNN). Sem escudos, sem rosto real de Reagan (só silhueta de ator de faroeste na TV).
// v1 (20/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd, floodlights } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["Why was Ronaldo named after a US president?", "Fact one first. In Madeira, teammates called him 'Crybaby'. He cried when they didn't pass.", "They also called him 'Little Bee'. Too fast to catch.", "Number two. At 15, his heart raced, even at rest.", "Doctors fixed it with a laser. He trained again within days.", "Number three. Madeira named its airport after him.", "Then unveiled a bronze bust… the internet couldn't stop laughing at.", "Number four. In 2024 he became the first person with one billion followers.", "But the strangest one came first…", "Harder childhood: Ronaldo's heart surgery… or Messi's nightly needles?", "Number five. His dad admired an actor who became US president.", "Ronald Reagan. So: Ronaldo."];
export const PLAN = [[0.08, 2.89], [3.19, 8.35], [8.65, 11.21], [11.51, 14.97], [15.62, 18.84], [19.14, 22.02], [22.32, 25.68], [25.98, 30.8], [31.1, 32.54], [32.84, 36.45], [36.75, 40.52], [41.17, 42.9]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).reagan, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).reagan; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(0.9 * 24);
const T = { cried: 6.81, reagan: 41.16, so: 41.87, ronaldo: 42.43, billion: 29.82 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(T.reagan), silence: [q(SEG[10][1]) + 2, q(SEG[11][0]) - 2] };
export const FREEZE = [];
export const HOLDS = [[q(T.ronaldo) + 14, N - 6]];
export let DOODLE = 0;
const C = castL1Plain("p108_reagan");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 9, 4, 5, 0, 3, 5, 9, 2, 0, 3, 0];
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

// cartão antigo de nome de bebê "RONALDO" com fita vermelha/branca/azul (sem bandeira); flip = 0..1 gira em Y; back mostra o número
function nameCard(x, y, s, rot, flip = 0, back = "") { const sx = Math.cos(Math.PI * flip), showBack = sx < 0;
  const front = `<rect x="-230" y="-150" width="460" height="300" rx="22" fill="#f3e6c8" stroke="#8a6a3a" stroke-width="10"/><rect x="-200" y="-122" width="400" height="244" rx="12" fill="none" stroke="#c9a868" stroke-width="5" stroke-dasharray="14 10"/>` +
    `<text y="-52" font-family="Barlow Condensed" font-weight="700" font-size="40" text-anchor="middle" fill="#8a6a3a" letter-spacing="6">IT'S A BOY</text><text y="46" font-family="Barlow Condensed" font-weight="800" font-size="104" text-anchor="middle" fill="#2a1d10">RONALDO</text>` +
    `<rect x="-230" y="96" width="460" height="18" fill="${RED}"/><rect x="-230" y="114" width="460" height="12" fill="#f4f4f0"/><rect x="-230" y="126" width="460" height="18" fill="#2a4aa8"/>` +
    `<path d="M-40,140 L-80,220 L-50,205 L-30,236 Z M40,140 L80,220 L50,205 L30,236 Z" fill="${RED}"/>`;
  const bk = `<rect x="-230" y="-150" width="460" height="300" rx="22" fill="${YEL}" stroke="#7a5a08" stroke-width="10"/><text y="62" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="190" text-anchor="middle" fill="#14161c">${back}</text>`;
  return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s * Math.max(0.04, Math.abs(sx)))} ${f2(s)})">${showBack ? bk : front}</g>`; }
const tear = (x, y, l, s = 1) => { const p = (l * 0.06) % 1; return `<path d="M${x},${f2(y + 160 * p * s)} q-22,40 0,60 q22,-20 0,-60" transform="scale(1)" fill="#7fd0ff" stroke="#2a7ab8" stroke-width="4" fill-opacity="${f2(1 - 0.6 * p)}"/>`; };

// ---------- 0 · gancho = capa: rosto do CR7 + cartão. Muda a cada 0,5 s: cartão sobe → sobrancelha → push-in no cartão → cartão gira e vira o "1" ----------
function shHook(l, len, o = {}) { const end = !!o.end;
  if (!end && l >= 50) { const k = l - 50, c = camBlock(k, len - 50, [{ s0: 1.0, s1: 1.08 }], 540, 1000);
    return c.open + bg("bgK", "#7a1424", "#1a0306") + glow(540, 1000, 600, 600, 0.45, "#ffb070", "k") + nameCard(540, 1020, 1.8, -4 + 3 * Math.sin(k * 0.2), clamp(k / 14), "1") + dust(l, 12) + c.close + SHADE(700, 0.4); }
  const up = end ? 1 : BZ.out(clamp(l / 12)), brow = end ? 1 : l < 12 ? 0.3 : 1, push = end ? 1.08 - 0.08 * BZ.io(clamp(l / 30)) : l < 24 ? 1.0 + 0.02 * clamp(l / 24) : 1.02 + 0.3 * BZ.io(clamp((l - 24) / 14));
  const flip = end ? 0 : clamp((l - 38) / 12), c = camBlock(l, len, [{ s0: push, s1: push }], end ? 540 : 700, end ? 1000 : 1120);
  let s = bg("bgH", "#6e1222", "#16030a") + glow(540, 900, 560, 520, 0.45, "#ffb070", "h");
  s += face(C.cr, { mouth: end && l > 20 ? "grin" : "press", brow, look: [6, 0] }, l, { s: 3.2, hy: 760, rot: -3, armR: [lerp(6, 70, up), lerp(-100, 110, up)], handR: "open" });
  s += nameCard(lerp(760, 720, up), lerp(1700, 1180, up), 0.95, -8 + 2 * Math.sin(l * 0.15), flip, "1");
  return c.open + s + dust(l, 12) + c.close + SHADE(700, 0.4); }

// ---------- 1 · Madeira, campo de terra: menino pede a bola, colegas riem → close dele chorando ----------
const dirt = (id) => bg(id, "#7ac0e8", "#3a7ab0") + `<path d="M0,820 Q200,700 420,780 T820,740 T1080,780 L1080,1100 L0,1100 Z" fill="#3a7a3a"/><path d="M0,900 Q300,840 600,900 T1080,880 L1080,1100 L0,1100Z" fill="#2a5a2a"/><rect y="1060" width="1080" height="860" fill="#b8743a"/>` +
  Array.from({ length: 14 }, (_, i) => { const R = rng(700 + i); return `<ellipse cx="${f2(R() * 1080)}" cy="${f2(1120 + R() * 760)}" rx="${f2(30 + R() * 60)}" ry="${f2(8 + R() * 10)}" fill="#9a5e2a" fill-opacity="0.6"/>`; }).join("");
function shCrybaby(l, len, kC) {
  if (l < kC) { const kT = q(5.1) - q(SEG[1][0]) + 2, cl = l >= kT, c = cl ? camBlock(l - kT, kC - kT, [{ s0: 1.55, s1: 1.65 }], 540, 1320) : camBlock(l, kT, [{ s0: 1.0, s1: 1.1, x0: -20, x1: 20 }], 540, 1400), laugh = Math.sin(l * 0.5);
    let s = dirt("bgD") + whoV("front", { armL: [80, 0], armR: [80, 0], handL: "open", handR: "open", face: { mouth: "shout", brow: 0.9 } }, C.kid, 540, 1850, 1.3);
    s += whoV("front", { armL: [6, -100], armR: [20, 60], face: { mouth: "grin", eyes: "happy" }, headRot: 6 * laugh }, C.mate1, 190, 1740, 1.05) + whoV("front", { armL: [20, 60], armR: [6, -100], face: { mouth: "grin", eyes: "happy" }, headRot: -6 * laugh }, C.mate2, 890, 1740, 1.05);
    s += `<circle cx="${f2(200 + 12 * Math.sin(l * 0.3))}" cy="1790" r="34" fill="#f4f4f0" stroke="#111" stroke-width="6"/>`;
    return c.open + s + c.close + SHADE(720, 0.4) + tag("'CRYBABY'", l - 6, 1700, "#7fd0ff"); }
  const k = l - kC, c = camBlock(k, len - kC, [{ s0: 1.0, s1: 1.12 }], 540, 1000);
  let s = dirt("bgD2") + face(C.kid, { mouth: "wobble", brow: 1.0, look: [0, 6] }, l, { s: 3.4, hy: 720, armL: [80, 0], armR: [80, 0], handL: "open", handR: "open" });
  s += tear(410, 1010, k) + tear(670, 1010, k + 8);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("NO PASS = TEARS", k - 4, 1720, "#7fd0ff"); }

// ---------- 2 · "Little Bee": menino dispara driblando em zigue-zague, linhas de velocidade → mais perto ----------
function shBee(l, len) { const kc = Math.round(len * 0.5), wide = l < kc, k = wide ? l : l - kc, ln = wide ? kc : len - kc;
  const x = 540 + (wide ? 200 : 120) * Math.sin(l * 0.22), c = camBlock(k, ln, [{ s0: wide ? 1.0 : 1.35, s1: wide ? 1.06 : 1.45 }], x, wide ? 1500 : 1300);
  let s = dirt("bgB");
  for (let i = 0; i < 9; i++) { const y = 1350 + i * 60, off = (l * 40 + i * 120) % 1400; s += `<path d="M${f2(1240 - off)},${y} l220,0" stroke="#fff6d8" stroke-width="10" stroke-linecap="round" stroke-opacity="0.55"/>`; }
  s += `<path d="M${f2(x - 300)},1880 ${Array.from({ length: 8 }, (_, i) => `L${f2(x - 300 + i * 40)},${f2(1840 + 40 * ((i % 2) * 2 - 1))}`).join(" ")}" stroke="${YEL}" stroke-width="12" fill="none" stroke-opacity="0.8"/>`;
  s += whoV("front", runFront(l * 0.45, { face: { mouth: "grin", brow: 0.7, look: [8, 0] } }), C.kid, x, 1860, 1.3) + `<circle cx="${f2(x + 60 + 14 * Math.sin(l * 0.9))}" cy="1850" r="34" fill="#f4f4f0" stroke="#111" stroke-width="6"/>`;
  // abelhinha de desenho (sem marca) atrás dele
  const bx = x - 260 + 30 * Math.sin(l * 0.6), by = 1300 + 40 * Math.cos(l * 0.5);
  s += `<g transform="translate(${f2(bx)} ${f2(by)})"><ellipse rx="56" ry="40" fill="${YEL}" stroke="#14161c" stroke-width="6"/><path d="M-20,-38 L-20,38 M10,-40 L10,40" stroke="#14161c" stroke-width="14"/><ellipse cx="-10" cy="-56" rx="30" ry="${f2(18 + 8 * Math.sin(l * 1.1))}" fill="#e8f4ff" fill-opacity="0.8" stroke="#14161c" stroke-width="4"/></g>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("'LITTLE BEE'", l - 4, 1700, YEL); }

// ---------- 3 · aos 15, coração disparado: adolescente sentado na maca + monitor → close do monitor ----------
function ecg(x, y, w, h, l, fast, col = "#3cff8a") { const per = fast ? 70 : 150, off = (l * (fast ? 14 : 8)) % per; let d = `M${x},${y}`;
  for (let px = 0; px <= w; px += 6) { const ph = (px + off) % per; const v = ph > per * 0.4 && ph < per * 0.46 ? -h * 0.9 : ph >= per * 0.46 && ph < per * 0.52 ? h * 0.5 : 0; d += ` L${x + px},${f2(y + v)}`; }
  return `<path d="${d}" stroke="${col}" stroke-width="7" fill="none"/>`; }
const monitor = (x, y, w, h, l, fast, bpm) => `<rect x="${x - 20}" y="${y - 20}" width="${w + 40}" height="${h + 40}" rx="22" fill="#2a2d34" stroke="#5a5f6a" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#04140a"/>` +
  ecg(x + 10, y + h * 0.55, w - 20, h * 0.35, l, fast) + `<text x="${x + w - 24}" y="${y + 84}" font-family="Barlow Condensed" font-weight="800" font-size="78" text-anchor="end" fill="${fast ? "#ff5a5a" : "#3cff8a"}">${bpm}</text><text x="${x + w - 24}" y="${y + 124}" font-family="Barlow Condensed" font-weight="700" font-size="34" text-anchor="end" fill="#8a9a90">BPM</text>`;
function shHeart(l, len) { const kc = Math.round(len * 0.48);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
    let s = bg("bgR", "#2a6a8a", "#06141e") + `<rect y="1640" width="1080" height="280" fill="#1a3a4a"/><rect x="60" y="1300" width="960" height="90" rx="20" fill="#e8eef2"/><rect x="60" y="1250" width="200" height="70" rx="26" fill="#f4f8fa"/><rect x="80" y="1390" width="30" height="260" fill="#8a9aa8"/><rect x="970" y="1390" width="30" height="260" fill="#8a9aa8"/>`;
    s += monitor(660, 700, 340, 260, l, true, 190) + whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "o", brow: 0.9, look: [8, -2] } }, C.teen, 400, 1880, 1.3);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("AGE 15", l - 4, 1760, "#ff8a8a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1050), beat = 1 + 0.06 * Math.max(0, Math.sin(k * 0.9));
  let s = bg("bgR2", "#0a3a2a", "#010806") + `<g transform="translate(540 1050) scale(${f2(beat)}) translate(-540 -1050)">` + monitor(140, 820, 800, 460, k, true, 190) + `</g>`;
  return c.open + s + c.close + SHADE(720, 0.4) + tag("EVEN AT REST", k - 3, 1700, "#ff8a8a"); }

// ---------- 4 · laser (feixe suave, nada gráfico) → linha normaliza → treinando dias depois ----------
function shLaser(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.05, s1: 1.0 }], 540, 1050), calm = clamp((l - kc * 0.5) / (kc * 0.4)), bpm = Math.round(lerp(190, 72, BZ.io(calm)) / 2) * 2;
    let s = bg("bgL", "#1a4a6a", "#030a12") + monitor(140, 1060, 800, 420, l, calm < 0.5, bpm);
    s += `<path d="M540,300 L${f2(500 + 20 * Math.sin(l * 0.3))},980 L${f2(580 + 20 * Math.sin(l * 0.3))},980 Z" fill="#9adfff" fill-opacity="${f2(0.25 + 0.15 * Math.sin(l * 0.4))}"/>` + glow(540, 980, 160, 60, 0.7, "#bff0ff", "lz");
    return c.open + s + c.close + SHADE(720, 0.4) + tag("LASER FIX", l - 4, 1700, "#9adfff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1, x0: -30, x1: 30 }], 540, 1400);
  let s = bg("bgT", "#5ab0e0", "#1a5a8a") + `<rect y="1120" width="1080" height="800" fill="#3a9a4a"/>` + Array.from({ length: 6 }, (_, i) => `<rect y="${1180 + i * 130}" width="1080" height="60" fill="#46a856"/>`).join("");
  for (let i = 0; i < 4; i++) { const x = (i * 300 - k * 22) % 1300 + 100; s += `<path d="M${f2(x)},1500 l-40,90 l80,0 Z" fill="#ff7a1a"/>`; }
  s += whoV("front", runFront(k * 0.4, { face: { mouth: "grin", brow: 0.6 } }), C.teen, 540, 1880, 1.35);
  return c.open + s + c.close + SHADE(720, 0.4) + tag("DAYS LATER", k - 3, 1700, LIME); }

// ---------- 5 · aeroporto: avião pousando sobre o mar → placa com o nome dele ----------
function shAirport(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100), u = clamp(l / kc);
    let s = bg("bgA", "#ffb060", "#3a5aa8") + `<rect y="1240" width="1080" height="680" fill="#1a6aa8"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${f2((i * 160 + l * 6) % 1200 - 60)},${1300 + i * 70} q40,-14 80,0" stroke="#bfe6ff" stroke-width="6" fill="none" stroke-opacity="0.6"/>`).join("");
    s += `<path d="M0,1240 L300,980 L520,1240 Z M600,1240 L860,1020 L1080,1180 L1080,1240Z" fill="#2a5a3a"/><rect x="80" y="1210" width="920" height="40" fill="#5a5f6a"/>`;
    const px = lerp(1180, 420, BZ.out(u)), py = lerp(620, 1150, BZ.io(u));
    s += `<g transform="translate(${f2(px)} ${f2(py)}) rotate(${f2(lerp(14, 3, u))}) scale(1.4)"><path d="M-170,0 Q-150,-28 0,-28 L150,-20 Q190,-10 150,10 L0,16 Q-150,16 -170,0Z" fill="#f4f4f0" stroke="#5a5f6a" stroke-width="5"/><path d="M-20,-6 L-90,90 L-40,90 L60,-4Z" fill="#c8ccd4"/><path d="M110,-18 L160,-90 L180,-90 L160,-12Z" fill="${RED}"/>` + Array.from({ length: 7 }, (_, i) => `<circle cx="${-110 + i * 30}" cy="-10" r="7" fill="#2a4aa8"/>`).join("") + `</g>`;
    return c.open + s + c.close + SHADE(720, 0.4) + tag("MADEIRA", l - 4, 1720, "#ffd08a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.12 }], 540, 1000);
  let s = bg("bgA2", "#c8dbe8", "#6a8aa0") + `<rect y="1400" width="1080" height="520" fill="#d8dde2"/>` + Array.from({ length: 5 }, (_, i) => `<rect x="${i * 240 - 20}" y="300" width="20" height="1100" fill="#8a9aa8"/>`).join("");
  s += `<g transform="translate(540 980)"><rect x="-460" y="-180" width="920" height="360" rx="20" fill="#14243a" stroke="#f2c40c" stroke-width="10"/><text y="-50" font-family="Barlow Condensed" font-weight="700" font-size="64" text-anchor="middle" fill="#f2c40c" letter-spacing="4">✈ AIRPORT</text><text y="70" font-family="Barlow Condensed" font-weight="800" font-size="112" text-anchor="middle" fill="#f4f4f0">CRISTIANO RONALDO</text></g>`;
  return c.open + s + dust(k, 10, "#ffffff") + c.close + SHADE(720, 0.4) + tag("HIS OWN AIRPORT", k - 3, 1700, "#ffd08a"); }

// ---------- 6 · o busto de bronze com sorriso torto → mais perto + "HAHA" subindo ----------
function bust(x, y, s, l) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-150" y="250" width="300" height="300" fill="#3a3d44"/><rect x="-170" y="230" width="340" height="40" fill="#4a4d54"/>` +
  `<path d="M-230,250 Q-200,120 -90,100 L90,100 Q200,120 230,250Z" fill="#8a5a22" stroke="#4a2e0e" stroke-width="8"/><rect x="-50" y="40" width="100" height="90" fill="#9a6a2a"/>` +
  `<ellipse cx="0" cy="-70" rx="150" ry="180" fill="#a8742e" stroke="#4a2e0e" stroke-width="8"/><path d="M-150,-120 Q-120,-260 0,-250 Q130,-260 150,-120 Q120,-190 0,-180 Q-110,-190 -150,-120Z" fill="#7a4e1a" stroke="#4a2e0e" stroke-width="6"/>` +
  `<ellipse cx="-55" cy="-90" rx="24" ry="${f2(14 + 2 * Math.sin(l * 0.3))}" fill="#5a3a12"/><ellipse cx="55" cy="-84" rx="22" ry="16" fill="#5a3a12"/><path d="M-70,-130 L-30,-120 M40,-122 L80,-136" stroke="#4a2e0e" stroke-width="10" stroke-linecap="round"/>` +
  `<path d="M0,-70 Q20,-20 -6,-8" stroke="#4a2e0e" stroke-width="8" fill="none"/><path d="M-90,30 Q-20,80 40,40 Q80,10 100,-10" stroke="#3a220a" stroke-width="12" fill="#e8d0a0" stroke-linejoin="round"/>` +
  `<path d="M-100,-150 Q-60,-160 -20,-150" stroke="#e0b060" stroke-width="10" fill="none" stroke-opacity="0.7"/></g>`; }
function shBust(l, len) { const kc = Math.round(len * 0.45);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.1 }], 540, 1050);
    let s = bg("bgU", "#4a2a6a", "#0a0614") + glow(540, 900, 500, 500, 0.5, "#ffd890", "u") + bust(540, 1000, 1.6, l);
    for (let i = 0; i < 6; i++) { const x = 140 + i * 160, fl = 0.5 + 0.5 * Math.sin(l * 0.4 + i * 1.7); s += `<circle cx="${x}" cy="${1700 + 20 * (i % 2)}" r="${f2(14 + 10 * fl)}" fill="#fff" fill-opacity="${f2(0.3 + 0.5 * fl)}"/>`; }
    return c.open + s + c.close + SHADE(720, 0.4) + tag("BRONZE BUST", l - 3, 1720, "#ffd08a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 900);
  let s = bg("bgU2", "#6a2a8a", "#14061c") + bust(540, 1080, 2.3, l + 30);
  for (let i = 0; i < 7; i++) { const R = rng(90 + i), p = ((k * 0.03 + R()) % 1), x = 120 + R() * 840;
    s += `<text x="${f2(x)}" y="${f2(1800 - 1200 * p)}" font-family="Barlow Condensed" font-weight="800" font-size="${f2(70 + R() * 40)}" text-anchor="middle" fill="${YEL}" fill-opacity="${f2(Math.min(1, 3 * (1 - p)))}" transform="rotate(${f2(-10 + 20 * R())} ${f2(x)} ${f2(1800 - 1200 * p)})">HAHA</text>`; }
  return c.open + s + c.close + SHADE(720, 0.4) + tag("THE INTERNET LAUGHED", k - 3, 1700, YEL); }

// ---------- 7 · 1 bilhão de seguidores: CR7 com o celular + contador → close do celular explodindo em partículas ----------
const fmtN = (n) => Math.round(n).toLocaleString("en-US");
function phone(x, y, s, count, boom) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-130" y="-250" width="260" height="500" rx="38" fill="#14161c" stroke="#5a5f6a" stroke-width="8"/><rect x="-112" y="-224" width="224" height="448" rx="22" fill="#1e2a44"/>` +
  `<circle cy="-120" r="54" fill="#f4f4f0" fill-opacity="0.9"/><text y="-104" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="${RED}">7</text>` +
  `<text y="10" font-family="Barlow Condensed" font-weight="800" font-size="${count >= 1e9 ? 46 : 42}" text-anchor="middle" fill="${count >= 1e9 ? YEL : "#f4f4f0"}">${fmtN(count)}</text><text y="54" font-family="Barlow Condensed" font-weight="700" font-size="30" text-anchor="middle" fill="#8a9ab8">FOLLOWERS</text>` +
  (boom > 0 ? glow(0, 20, 220 * boom, 140 * boom, 0.8 * (1 - boom * 0.6), "#ffe27a", "pb") : "") + `</g>`; }
function shBillion(l, len, kB) { const kc = Math.round(len * 0.45), cnt = (k) => Math.min(1e9, 1e9 * (1 - Math.pow(1 - clamp(k / (kB - 4)), 3)));
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1100);
    let s = bg("bgF", "#1a3a8a", "#04081a") + glow(540, 900, 560, 560, 0.4, "#7aa0ff", "f") + face(C.cr, { mouth: "grin", brow: 0.6, look: [8, 8] }, l, { s: 3.0, hy: 760, armR: [60, 120], handR: "open" });
    s += phone(760, 1300, 1.0, cnt(Math.floor(l / 2) * 2), 0);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("2024", l - 3, 1720, "#9ab8ff"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000), boom = clamp((l - kB) / 16), v = cnt(Math.floor(l / 2) * 2);
  let s = bg("bgF2", "#2a4aa8", "#06081a") + phone(540, 1000, 2.2, v, boom);
  if (boom > 0) for (let i = 0; i < 24; i++) { const R = rng(300 + i), a = R() * 6.283, d = 200 + 700 * BZ.out(boom) * (0.5 + R()), x = 540 + Math.cos(a) * d, y = 1000 + Math.sin(a) * d;
    s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(10 + 16 * R())}" fill="${i % 3 ? YEL : "#ff7aa0"}" fill-opacity="${f2(1 - boom * 0.8)}"/>`; }
  return c.open + s + c.close + SHADE(720, 0.4) + tag("1 BILLION", k - 3, 1720, YEL); }

// ---------- 8 · "the strangest one came first": o cartão girando de novo ----------
function shStrange(l, len) { const c = camBlock(l, len, [{ s0: 1.25, s1: 1.0 }], 540, 1000);
  return c.open + bg("bgS", "#7a1424", "#1a0306") + glow(540, 1000, 600, 600, 0.45, "#ffb070", "s") + nameCard(540, 1020, 1.7, -6 + 4 * Math.sin(l * 0.3), (l * 0.04) % 1, "5") + dust(l, 12) + c.close + SHADE(700, 0.4); }

// ---------- 9 · duelo: Ronaldo adolescente (monitor) × Messi menino (caneta de injeção pequena, sem agulha em close) ----------
function pen(x, y, r) { return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-22" y="-120" width="44" height="200" rx="18" fill="#e8eef4" stroke="#5a6a7a" stroke-width="6"/><rect x="-22" y="-60" width="44" height="50" fill="#5ab0e0"/><rect x="-14" y="80" width="28" height="30" rx="6" fill="#c8ccd4"/><rect x="-26" y="-150" width="52" height="40" rx="10" fill="#5a6a7a"/></g>`; }
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, k = sw ? l - kc : l, c = camBlock(k, sw ? len - kc : kc, [{ s0: sw ? 1.7 : 1.0, s1: sw ? 1.8 : 1.06 }], sw ? 830 : 540, sw ? 1250 : 1100);
  let s = `<rect width="540" height="1920" fill="#7a1a2a"/><rect x="540" width="540" height="1920" fill="#2a6ab8"/>` + glow(270, 1000, 320, 520, 0.35, "#ff9a7a", "dl") + glow(810, 1000, 320, 520, 0.35, "#9ad0ff", "dr");
  s += `<g transform="translate(80 640) scale(0.5)">` + monitor(0, 0, 680, 320, l, true, 190) + `</g>`;
  s += whoV("front", { armL: [6, -100], armR: [6, -100], face: { mouth: "o", brow: 0.9, look: [8, 0] } }, C.teen, 270, 1900, 1.05);
  s += whoV("front", { armL: [6, -100], armR: [60, 110], handR: "fist", face: { mouth: "press", brow: 0.7, look: [-8, 0] } }, C.messi, 810, 1900, 1.15) + pen(950, 1120, -20 + 4 * Math.sin(l * 0.2));
  s += `<rect x="532" width="16" height="1920" fill="#f4f4f0"/><circle cx="540" cy="1260" r="86" fill="#14161c" stroke="#f4f4f0" stroke-width="8"/><text x="540" y="1290" font-family="Barlow Condensed" font-style="italic" font-weight="800" font-size="84" text-anchor="middle" fill="${YEL}">VS</text>`;
  return c.open + s + c.close + SHADE(720, 0.45) + tag("RONALDO OR MESSI?", l - 6, 1730, YEL); }

// ---------- 10 · Madeira, 1985: bebê no berço, pais debruçados → TV antiga com silhueta de ator de faroeste ----------
function oldTV(x, y, s, l, label) { const sn = (l % 4) < 2 ? 0.08 : 0.12;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-300" y="-230" width="600" height="460" rx="40" fill="#6a4a2a" stroke="#3a2412" stroke-width="10"/><rect x="-250" y="-190" width="420" height="340" rx="50" fill="#1a2a2a"/>` +
    `<clipPath id="tvS"><rect x="-250" y="-190" width="420" height="340" rx="50"/></clipPath><g clip-path="url(#tvS)"><rect x="-250" y="-190" width="420" height="340" fill="#8aa8a0"/><rect x="-250" y="40" width="420" height="120" fill="#6a8a7a"/>` +
    `<g transform="translate(-40 150)"><path d="M-50,0 L-40,-120 Q-60,-130 -46,-170 L46,-170 Q60,-130 40,-120 L50,0Z" fill="#14181a"/><circle cy="-196" r="30" fill="#14181a"/><path d="M-70,-214 Q0,-250 70,-214 L50,-206 Q0,-226 -50,-206Z" fill="#14181a"/><path d="M-20,-238 Q0,-262 20,-238Z" fill="#14181a"/></g>` +
    `<rect x="-250" y="-190" width="420" height="340" fill="#fff" fill-opacity="${sn}"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="-250" y="${-190 + i * 34}" width="420" height="4" fill="#000" fill-opacity="0.15"/>`).join("") + `</g>` +
    `<circle cx="235" cy="-100" r="30" fill="#c8a878" stroke="#3a2412" stroke-width="6"/><circle cx="235" cy="0" r="30" fill="#c8a878" stroke="#3a2412" stroke-width="6"/><path d="M-100,-230 L-170,-330 M100,-230 L170,-330" stroke="#3a3d44" stroke-width="8"/>` +
    (label ? `<rect x="-240" y="90" width="400" height="60" fill="#000" fill-opacity="0.6"/><text x="-40" y="135" font-family="Barlow Condensed" font-weight="800" font-size="44" text-anchor="middle" fill="#f4f4f0">${label}</text>` : "") + `</g>`; }
function shCrib(l, len) { const kc = Math.round(len * 0.48);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.08 }], 540, 1300), rock = 4 * Math.sin(l * 0.15);
    let s = bg("bgC", "#c88a4a", "#3a1e0a") + glow(540, 1100, 520, 420, 0.5, "#ffe0a0", "c") + `<rect y="1560" width="1080" height="360" fill="#5a3418"/>`;
    s += whoV("front", { armL: [6, -100], armR: [40, 10], face: { mouth: "grin", eyes: "happy", look: [6, 8] }, headRot: 8 }, C.dad, 250, 1880, 1.15) + whoV("front", { armL: [40, 10], armR: [6, -100], face: { mouth: "grin", eyes: "happy", look: [-6, 8] }, headRot: -8 }, C.mom, 830, 1880, 1.1);
    s += `<g transform="translate(540 1500) rotate(${f2(rock)})"><path d="M-260,0 L260,0 L230,180 L-230,180Z" fill="#f3e6c8" stroke="#8a6a3a" stroke-width="10"/>` + Array.from({ length: 9 }, (_, i) => `<rect x="${-230 + i * 56}" y="-140" width="14" height="150" fill="#d8c09a"/>`).join("") + `<rect x="-260" y="-150" width="520" height="22" rx="10" fill="#c9a868"/>` +
      `<ellipse cx="0" cy="-10" rx="150" ry="60" fill="#bfe0ff"/><circle cx="-110" cy="-40" r="54" fill="#c08a5a"/><path d="M-130,-46 q8,-6 16,0 M-104,-46 q8,-6 16,0" stroke="#3a2412" stroke-width="5" fill="none"/></g>`;
    return c.open + s + c.close + SHADE(720, 0.4) + tag("MADEIRA, 1985", l - 4, 1730, "#ffd08a"); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.12 }], 540, 1000);
  return c.open + bg("bgV", "#6a4a2a", "#140a04") + glow(470, 980, 420, 340, 0.45, "#bfe8e0", "v") + oldTV(540, 1000, 1.55, l, "") + c.close + SHADE(720, 0.4) + tag("ACTOR → PRESIDENT", k - 3, 1720, "#bfe8e0"); }

// ---------- 11 · "Ronald Reagan. So: Ronaldo." → volta ao rosto do quadro 0 (loop) ----------
function shReveal(l, len) { const kS = q(T.ronaldo) - q(T.reagan) + 2;
  if (l < kS) { const c = camBlock(l, kS, [{ s0: 1.25, s1: 1.4 }], 470, 990);
    return c.open + bg("bgV2", "#6a4a2a", "#140a04") + oldTV(540, 1000, 1.55, l + 50, "RONALD REAGAN") + c.close + SHADE(720, 0.4); }
  const k = l - kS; return shHook(k, len - kS, { end: true }); }

const S = { cry: q(SEG[1][0]) - 2, bee: q(SEG[2][0]) - 2, heart: q(SEG[3][0]) - 2, laser: q(SEG[4][0]) - 2, air: q(SEG[5][0]) - 2, bust: q(SEG[6][0]) - 2, bil: q(SEG[7][0]) - 2, str: q(SEG[8][0]) - 2, duel: q(SEG[9][0]) - 2, crib: q(SEG[10][0]) - 2, rev: q(T.reagan) - 4 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  if (f < S.cry) { sc = shHook(f, S.cry); if (f < 50) tx = textStatic("NAMED AFTER A", 99, { size: 116, y: 330, maxW: 900 }) + textStatic("PRESIDENT?", 0, { size: 116, y: 330 + 112, maxW: 900 }).replace(/#b8f135/gi, YEL); }
  else if (f < S.bee) sc = shCrybaby(f - S.cry, S.bee - S.cry, q(T.cried) - S.cry);
  else if (f < S.heart) sc = shBee(f - S.bee, S.heart - S.bee);
  else if (f < S.laser) sc = shHeart(f - S.heart, S.laser - S.heart);
  else if (f < S.air) sc = shLaser(f - S.laser, S.air - S.laser);
  else if (f < S.bust) sc = shAirport(f - S.air, S.bust - S.air);
  else if (f < S.bil) sc = shBust(f - S.bust, S.bil - S.bust);
  else if (f < S.str) sc = shBillion(f - S.bil, S.str - S.bil, q(T.billion) - S.bil);
  else if (f < S.duel) sc = shStrange(f - S.str, S.duel - S.str);
  else if (f < S.crib) sc = shDuel(f - S.duel, S.crib - S.duel);
  else if (f < S.rev) sc = shCrib(f - S.crib, S.rev - S.crib);
  else sc = shReveal(f - S.rev, N - S.rev);
  if (f >= S.cry && f < S.rev) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.rev) { const l = f - S.rev, kS = q(T.ronaldo) - q(T.reagan) + 2;
    tx += l < kS ? text("RONALD REAGAN", 99, l, { size: 120, y: 360, maxW: 900, style: "blur", stagger: 1 }) : text("SO: RONALDO.", 1, l - kS, { size: 130, y: 360, maxW: 900, style: "blur", stagger: 1 }); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
