// Football Mythos · #72 "How Did Denmark Win a Euro Without Qualifying?" — PRINCIPAL (~42 s, loop) · zebra/mito.
// Fatos do roteiro (Euro 92: 2º atrás da Iugoslávia, que foi excluída; chamada < 2 semanas antes; mito da praia desmentido pelo próprio Schmeichel; Laudrup fora; 0–0, 0–1, 2–1 França; pênalti do Van Basten defendido; final 2–0 Alemanha, Jensen e Vilfort).
// Camisas lisas, sem escudo; troféu genérico. Sem imagem de guerra (só o carimbo BANNED na tabela).
// v1 (22/12, animador-lote3).
import { readFileSync } from "fs";
import { camBlock, text, textStatic, SHADE, resetSat, svgFrame, vig, f2, who, BZ, clamp, rng, crowd } from "./fm2.mjs";
import { runFront } from "./poses_fm.mjs";
import { castL1Plain } from "./casts_lote1.mjs";

export const TXT0 = ["How did Denmark win a Euro without qualifying?", "Euro 1992. Denmark finish behind Yugoslavia. They're out.", "Then war. Yugoslavia are banned. Denmark get the call, less than two weeks before kick-off.", "The legend says they were on the beach. Schmeichel: \"The myth is that we were all on the beach.\"", "But that's not the strange part. Their biggest star, Michael Laudrup, had quit the team.", "A draw. A defeat. Then they beat France.", "Semi-final, penalties. Schmeichel stops Marco van Basten.", "Final: world champions Germany. John Jensen scores…", "Schmeichel or Buffon: who'd you want in goal for a final?", "Kim Vilfort. Two-nil. Champions, without even qualifying."];
export const PLAN = [[0.08, 3.26], [3.58, 7.69], [8.01, 13.49], [13.81, 18.39], [18.71, 22.77], [23.09, 25.49], [25.81, 29.37], [29.69, 33.07], [33.39, 36.21], [37.13, 40.55]];
const NAR = "/work/animador/lote3/narr";
let SEG = PLAN, TXT = TXT0;
try { const s = JSON.parse(readFileSync(`${NAR}/segs.json`, "utf8")).dk92, t = JSON.parse(readFileSync(`${NAR}/textos.json`, "utf8")).dk92; if (s && t) { SEG = s; TXT = t; } } catch (e) {}
export const D0 = 2;
const q = (sec) => Math.round(sec * 24) + D0;
const QA = SEG[SEG.length - 1][0], QB = SEG[SEG.length - 1][1];
export const N = q(QB) + Math.round(1.5 * 24);
const T = { call: 10.51, myth: 16.0, laudrup: 21.0, defeat: 23.8, france: 24.43, vb: 27.6, jensen: 31.8, twonil: 38.1 };
export const TL = { N, starts: SEG.map(([a]) => q(a)), ends: SEG.map(([, b]) => q(b)), qOn: q(QA) - 6, loopAt: N, virada: q(QA), silence: [q(SEG[8][1]) + 2, q(SEG[9][0]) - 2], T: Object.fromEntries(Object.entries(T).map(([k, v]) => [k, q(v)])) };
export const FREEZE = [];
export const HOLDS = [[q(QA) + 18, q(QA) + 36]];
export let DOODLE = 0;
const C = castL1Plain("p72_dk92");
const lerp = (a, b, u) => a + (b - a) * u;
const LIME = "#b8f135", RED = "#d8263a", YEL = "#f2c40c";

let FR = 0;
function whoV(v, pose, M, x, y, s, o) { const ph = x * 0.013, k = Math.sin((2 * Math.PI * FR) / 62 + ph), amp = Math.min(0.012, 6 / (700 * s));
  const blink = v !== "back" && (FR + Math.round(ph * 23)) % 72 < 3 && !(pose.face && pose.face.eyes);
  const pz = blink ? { ...pose, face: { ...(pose.face ?? {}), eyes: "closed" } } : pose;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(1 - amp * 0.3 * k)} ${f2(1 + amp * k)}) translate(${f2(-x)} ${f2(-y)})">` + who(v, pz, M, x, y, s, o) + `</g>`; }
function dust(l, n = 18, col = "#fff2c8") { let s = ""; for (let i = 0; i < n; i++) { const R = rng(5000 + i), sp = 2 + R() * 4, x = (R() * 1080 + 30 * Math.sin(l * 0.05 + i)) % 1080, y = 1920 - ((R() * 1920 + l * sp) % 2100), r = 2 + R() * 5;
  s += `<circle cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="${col}" fill-opacity="${f2(0.08 + 0.2 * Math.abs(Math.sin(l * 0.09 + i)))}"/>`; } return s; }
const HL = [99, 7, 4, 10, 4, 6, 3, 6, 0, 99];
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
const trophy = (x, y, s, rot = 0) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><path d="M-90,-160 L90,-160 Q90,-20 0,10 Q-90,-20 -90,-160Z" fill="#f2c40c" stroke="#7a5a00" stroke-width="8"/>` +
  `<path d="M-90,-140 Q-150,-140 -140,-80 Q-130,-40 -70,-40" fill="none" stroke="#c89a00" stroke-width="16"/><path d="M90,-140 Q150,-140 140,-80 Q130,-40 70,-40" fill="none" stroke="#c89a00" stroke-width="16"/>` +
  `<rect x="-18" y="10" width="36" height="70" fill="#d8aa10" stroke="#7a5a00" stroke-width="6"/><rect x="-70" y="80" width="140" height="44" rx="8" fill="#5a3a14" stroke="#2a1a08" stroke-width="6"/><ellipse cx="-40" cy="-110" rx="16" ry="40" fill="#fff6c0" opacity="0.5"/></g>`;
const glove = (x, y, s, rot = 0) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${f2(s)})"><rect x="-60" y="-80" width="120" height="150" rx="50" fill="#f4f4f0" stroke="#1a1a1a" stroke-width="8"/><rect x="-60" y="40" width="120" height="40" rx="10" fill="#2ab07a" stroke="#1a1a1a" stroke-width="6"/><path d="M-30,-70 L-30,0 M0,-76 L0,0 M30,-70 L30,0" stroke="#9a9aa0" stroke-width="6"/></g>`;
const pitch = (id, sky = ["#0b1a3a", "#2a4a8a"], cols = ["#c8102e", "#f4f4f0", "#14161c", "#f2c40c"]) => bg(id, sky[1], sky[0]) + crowd(-20, 600, 1120, 560, cols, 50, FR, 0.7, 10, 24) +
  `<rect y="1150" width="1080" height="770" fill="#2a8a3a"/>` + Array.from({ length: 5 }, (_, i) => `<rect y="${1150 + i * 160}" width="1080" height="80" fill="#279032" opacity="0.7"/>`).join("");
const board = (t, l, y = 1680, col = "#f4f4f0") => { const u = BZ.out(clamp(l / 8)); return `<g transform="translate(540 ${y})" opacity="${f2(u)}"><rect x="-430" y="-62" width="860" height="124" rx="16" fill="#0b0d14" fill-opacity="0.9" stroke="#f4f4f0" stroke-opacity="0.4" stroke-width="4"/>` +
  `<text y="22" font-family="Barlow Condensed" font-weight="800" font-size="66" text-anchor="middle" fill="${col}" letter-spacing="3">${t}</text></g>`; };
const stampT = (t, l, x = 540, y = 1100, sz = 190, rot = -10, col = RED) => { const u = BZ.out(clamp(l / 6)); return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f2(1.6 - 0.6 * u)})" opacity="${f2(clamp(l / 3))}"><rect x="${-sz * 0.3 * t.length - 30}" y="${-sz * 0.62}" width="${sz * 0.6 * t.length + 60}" height="${sz * 1.24}" rx="20" fill="none" stroke="${col}" stroke-width="18"/><text y="${sz * 0.36}" font-family="Barlow Condensed" font-weight="800" font-size="${sz}" text-anchor="middle" fill="${col}">${t}</text></g>`; };
const GX = 540, GY = 760;
function goalNet(bulge = 0) { let s = `<g transform="translate(${GX} ${GY})"><rect x="-330" y="-150" width="660" height="300" fill="#0c1a10" fill-opacity="0.35"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M${-330 + i * 55},-150 Q${-330 + i * 55},${f2(-10 + 40 * bulge)} ${-330 + i * 55},150" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  for (let j = 0; j <= 5; j++) s += `<path d="M-330,${-150 + j * 60} Q0,${f2(-150 + j * 60 - 50 * bulge)} 330,${-150 + j * 60}" stroke="#e8e8e8" stroke-width="3" fill="none" opacity="0.7"/>`;
  return s + `<path d="M-340,160 L-340,-160 L340,-160 L340,160" stroke="#f4f4f0" stroke-width="22" fill="none"/></g>`; }
function shot(l, len, o) { const kick = o.kick ?? 10, fly = o.fly ?? 14, uu = (l - kick) / fly, u = clamp(o.freeze != null ? Math.min(uu, o.freeze) : uu), c = camBlock(l, len, [{ s0: o.s0 ?? 1.0, s1: o.s1 ?? 1.06 }], 540, o.cy ?? 1100);
  let s = pitch(o.id, o.sky) + goalNet(uu >= 1 ? Math.exp(-(l - kick - fly) / 10) * Math.abs(Math.cos((l - kick - fly) * 0.5)) : 0);
  if (o.keeper) s += whoV("front", { armL: [110, 10], armR: [110, 10], handL: "open", handR: "open", face: { mouth: "o", brow: 0.8 } }, o.keeper, lerp(540, o.kx ?? 380, BZ.out(clamp((l - kick) / 10))), GY + 140, 0.42);
  const bx = lerp(o.bx ?? 620, o.tx ?? 400, u), by = lerp(1820, GY + 60, u) - 260 * Math.sin(Math.PI * u) * (o.arc ?? 0.6), br = lerp(30, 16, u);
  s += whoV("front", l < kick - 4 ? runFront(l * 0.45, { face: { mouth: "press", brow: 0.6 } }) : l < kick ? { armL: [60, 0], armR: [60, 0], face: { mouth: "press", brow: 0.8 } } : { armL: [120, 0], armR: [40, -40], face: { mouth: "shout", brow: 0.9 } }, o.who, 540, 1900, 1.15);
  s += ball(bx, by, f2(br));
  if (uu >= 1 && o.freeze == null) s += `<rect width="1080" height="1920" fill="#fff" fill-opacity="${f2(0.35 * clamp(1 - (l - kick - fly) / 8))}"/>`;
  return c.open + s + c.close + SHADE(720, 0.4); }

// ---------- 0 · gancho = capa: Schmeichel gritando, braços em estrela, troféu. A cada 0,5 s: braços abrem → grito → troféu treme → push-in nas luvas ----------
function shHook(l, len, o = {}) { const end = !!o.end, b = end ? 1 : Math.min(4, Math.floor(l / 12));
  const open = end ? lerp(1, 0.6, BZ.io(clamp((l - (len - 12)) / 11))) : b === 0 ? lerp(0.6, 1, BZ.out(clamp(l / 10))) : 1, S = 2.4, hy = 820;
  const push = end ? 1.0 + 0.15 * (1 - BZ.io(clamp(l / len))) : b < 3 ? 1.0 + 0.04 * BZ.io(clamp(l / 36)) : b === 3 ? 1.04 + 0.28 * BZ.io(clamp((l - 36) / 9)) : 1.32 - 0.22 * BZ.io(clamp((l - 48) / Math.max(1, len - 48)));
  const c = camBlock(l, len, [{ s0: push, s1: push }], 540, b >= 3 ? 1350 : 1000);
  let s = bg("bgH", "#b0182a", "#3a0408") + glow(540, 1000, 600, 600, 0.35, "#ffd070", "h");
  s += face(C.sch, { mouth: end ? (l > len - 8 ? "open" : "shout") : b >= 1 ? "shout" : "open", brow: 0.9, look: [0, 0] }, l, { s: S, hy, armL: [lerp(60, 105, open), lerp(40, 0, open)], armR: [lerp(60, 105, open), lerp(40, 0, open)], handL: "open", handR: "open" });
  const sh = b === 2 ? 6 * Math.sin(l * 2.2) : 0;
  s += trophy(540 + sh, 1540, 1.5, sh * 0.6) + glove(400, 1480, 1.0, -20) + glove(680, 1480, 1.0, 20);
  return c.open + s + c.close + SHADE(700, 0.4); }

// ---------- 1 · tabela do grupo (sem logos): Dinamarca abaixo da Iugoslávia, riscada ----------
function table(l, k0, banned = -1) { const rows = [["YUGOSLAVIA", "14"], ["DENMARK", "13"], ["N. IRELAND", "10"], ["AUSTRIA", "6"]];
  let s = `<g transform="translate(540 1050) rotate(-3)"><rect x="-430" y="-330" width="860" height="660" rx="20" fill="#f4f1e6" stroke="#2a2d34" stroke-width="8"/><text x="-380" y="-250" font-family="Barlow Condensed" font-weight="800" font-size="64" fill="#1a1a1a">QUALIFYING · GROUP 4</text>`;
  rows.forEach(([n, p], i) => { const y = -150 + i * 120; s += `<text x="-380" y="${y + 20}" font-family="Barlow Condensed" font-weight="800" font-size="74" fill="${i === 1 ? RED : "#1a1a1a"}">${i + 1}. ${n}</text><text x="380" y="${y + 20}" font-family="Barlow Condensed" font-weight="800" font-size="74" text-anchor="end" fill="#1a1a1a">${p}</text>`; });
  const st = clamp((l - k0) / 10); s += `<path d="M-400,-14 L${f2(-400 + 800 * BZ.out(st))},-14" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>`;
  if (banned >= 0) s += `<g transform="translate(0 -130)">` + stampT("BANNED", banned, 0, 0, 120, -6) + `</g>`;
  return s + `</g>`; }
function shTable(l, len) { const kS = Math.round(len * 0.5), cl = l >= kS, c = cl ? camBlock(l - kS, len - kS, [{ s0: 1.7, s1: 1.8 }], 240, 1060) : camBlock(l, kS, [{ s0: 1.0, s1: 1.1, x0: 30, x1: -30 }], 540, 1050);
  return c.open + bg("bgT", "#2a3a5a", "#080c16") + table(l, Math.round(len * 0.55)) + c.close + SHADE(720, 0.3) + tag("DIDN'T QUALIFY", l - Math.round(len * 0.55) - 2, 1720, "#ff8a8a"); }

// ---------- 2 · Iugoslávia excluída (carimbo na tabela) → telefone num vestiário vazio → calendário ----------
const phoneOld = (x, y, s, l, ring) => `<g transform="translate(${f2(x + (ring ? 4 * Math.sin(l * 3) : 0))} ${f2(y)}) scale(${f2(s)})"><path d="M-160,60 L-120,-60 L120,-60 L160,60Z" fill="#c8102e" stroke="#4a0610" stroke-width="8"/><rect x="-170" y="-120" width="340" height="70" rx="35" fill="#a00c24" stroke="#4a0610" stroke-width="8"/><circle cy="10" r="50" fill="#f4f4f0" stroke="#4a0610" stroke-width="6"/></g>` +
  (ring ? `<g stroke="${YEL}" stroke-width="8" fill="none"><path d="M${x + 200},${y - 120} q30,-20 30,-50"/><path d="M${x + 240},${y - 100} q50,-30 50,-80"/><path d="M${x - 200},${y - 120} q-30,-20 -30,-50"/></g>` : "");
function shCall(l, len) { const kC = q(T.call) - S.call, kW = q(11.75) - S.call;
  if (l < kC) { const c = camBlock(l, kC, [{ s0: 1.15, s1: 1.25 }], 540, 960); return c.open + bg("bgB", "#2a3a5a", "#080c16") + table(200, 0, l - 12) + c.close + SHADE(720, 0.3); }
  if (l < kW + 6) { const k = l - kC, c = camBlock(k, kW + 6 - kC, [{ s0: 1.0, s1: 1.1 }], 540, 1200);
    let s = bg("bgV", "#3a4a5a", "#0c1016") + Array.from({ length: 6 }, (_, i) => `<rect x="${60 + i * 165}" y="700" width="150" height="700" rx="8" fill="#5a6a7a" stroke="#2a3038" stroke-width="6"/><circle cx="${110 + i * 165}" cy="1000" r="10" fill="#2a3038"/>`).join("") + `<rect y="1400" width="1080" height="520" fill="#4a3a2a"/><rect x="200" y="1300" width="680" height="60" fill="#7a5a3a"/>`;
    s += phoneOld(540, 1240, 1.0, l, (l % 10) < 6);
    return c.open + s + c.close + SHADE(720, 0.3) + tag("DENMARK GET THE CALL", k - 2, 1720, YEL); }
  const k = l - kW - 6, c = camBlock(k, len - kW - 6, [{ s0: 1.0, s1: 1.1 }], 540, 1000), torn = Math.floor(k / 4);
  let s = bg("bgC", "#5a2a2a", "#140606") + `<g transform="translate(540 1000)"><rect x="-300" y="-320" width="600" height="640" rx="20" fill="#f4f4f0" stroke="#2a2d34" stroke-width="8"/><rect x="-300" y="-320" width="600" height="120" rx="20" fill="#c8102e"/>` +
    `<text y="-232" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#fff">KICK-OFF IN</text><text y="130" font-family="Barlow Condensed" font-weight="800" font-size="280" text-anchor="middle" fill="#1a1a1a">${Math.max(1, 12 - torn)}</text><text y="230" font-family="Barlow Condensed" font-weight="800" font-size="70" text-anchor="middle" fill="#6a6a6a">DAYS</text></g>`;
  for (let p = 0; p < torn; p++) { const a = (k - p * 4), R = rng(40 + p); s += `<g transform="translate(${f2(540 + a * (14 + R() * 10) * (p % 2 ? 1 : -1))} ${f2(860 - a * 10 + a * a * 0.9)}) rotate(${f2(a * 7 * (p % 2 ? 1 : -1))})"><rect x="-200" y="-150" width="400" height="300" fill="#f4f4f0" stroke="#9a9aa0" stroke-width="5" opacity="${f2(clamp(1 - a / 30))}"/></g>`; }
  return c.open + s + c.close + tag("&lt; 2 WEEKS", k - 2, 1720, YEL); }

// ---------- 3 · o mito da praia: cadeira de praia com bola → carimbo MYTH ----------
function shBeach(l, len) { const kM = q(T.myth) - S.beach, c = l < kM ? camBlock(l, kM, [{ s0: 1.0, s1: 1.18, x0: -60, x1: 40 }], 540, 1100) : camBlock(l - kM, len - kM, [{ s0: 1.7, s1: 2.0, x0: -60, x1: 60 }], 540, 1450);
  let s = bg("bgS", "#6ac0f0", "#2a80c0") + `<circle cx="820" cy="560" r="110" fill="#ffe070"/>` + glow(820, 560, 300, 300, 0.4, "#fff0a0", "sun") +
    `<path d="M0,${f2(1050 + 10 * Math.sin(l * 0.15))} Q270,${f2(1020 + 10 * Math.sin(l * 0.15 + 1))} 540,${f2(1050 + 10 * Math.sin(l * 0.15 + 2))} T1080,1050 L1080,1240 L0,1240Z" fill="#2a90d0"/><rect y="1200" width="1080" height="720" fill="#f0d898"/>` +
    `<g transform="translate(540 1450)"><path d="M-160,-200 L160,-200 L200,140 L-200,140Z" fill="#c8102e" stroke="#4a0610" stroke-width="8"/>` + [-120, -40, 40, 120].map((x) => `<rect x="${x - 20}" y="-200" width="40" height="340" fill="#f4f4f0" opacity="0.9"/>`).join("") + `<path d="M-200,140 L-240,300 M200,140 L240,300 M-160,-200 L-220,300 M160,-200 L220,300" stroke="#8a6a3a" stroke-width="14"/></g>` + ball(420, 1720, 60);
  s += Array.from({ length: 3 }, (_, i) => `<ellipse cx="${f2((200 + i * 380 + l * (2 + i)) % 1300 - 100)}" cy="${300 + i * 90}" rx="${120 + i * 30}" ry="40" fill="#fff" fill-opacity="0.7"/>`).join("");
  s += Array.from({ length: 40 }, (_, i) => { const R = rng(2200 + i), x = (R() * 1300 + l * (6 + R() * 8)) % 1300 - 100, y = 1250 + R() * 600; return `<ellipse cx="${f2(x)}" cy="${f2(y + 6 * Math.sin(l * 0.3 + i))}" rx="${f2(4 + R() * 6)}" ry="3" fill="#c8a868" opacity="0.8"/>`; }).join("");
  if (l >= kM) s += `<rect width="1080" height="1920" fill="#1a0a10" fill-opacity="0.55"/>` + stampT("MYTH", l - kM, 540, 1450, 130, -10 + 2 * Math.sin((l - kM) * 0.15));
  return c.open + s + c.close + SHADE(720, 0.3) + (l < kM ? tag("BEACH?", l - 4, 1720, YEL) : ""); }

// ---------- 4 · Laudrup em casa, no sofá, vendo TV de tubo → close na TV ----------
const tv = (x, y, s, l, inner) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-260" y="-200" width="520" height="400" rx="40" fill="#5a4a3a" stroke="#2a1e14" stroke-width="10"/><rect x="-220" y="-165" width="360" height="300" rx="30" fill="#1a3a2a"/>` + (inner ?? "") +
  `<rect x="-220" y="-165" width="360" height="300" rx="30" fill="#fff" fill-opacity="${f2(0.06 + 0.04 * ((l % 4) < 2))}"/><circle cx="200" cy="-90" r="24" fill="#2a1e14"/><circle cx="200" cy="-20" r="24" fill="#2a1e14"/><path d="M-120,200 L-160,260 M120,200 L160,260" stroke="#2a1e14" stroke-width="12"/></g>`;
const tvPitch = (l) => `<rect x="-220" y="-40" width="360" height="175" fill="#2a8a3a"/>` + [0, 1, 2].map((i) => `<circle cx="${f2(-180 + ((l * 3 + i * 110) % 330))}" cy="${30 + i * 30}" r="9" fill="${i % 2 ? "#c8102e" : "#f4f4f0"}"/>`).join("");
function shLaudrup(l, len) { const kc = Math.round(len * 0.5);
  if (l < kc) { const c = camBlock(l, kc, [{ s0: 1.0, s1: 1.06 }], 540, 1100);
    let s = bg("bgR", "#4a3a5a", "#100a14") + `<rect y="1300" width="1080" height="620" fill="#3a2a24"/>` + tv(830, 1080, 0.8, l, tvPitch(l)) + glow(830, 1060, 300, 260, 0.35, "#9ae0b0", "tv");
    s += whoV("front", { armL: [20, 60], armR: [20, 60], face: { mouth: "press", brow: -0.3, look: [10, 0] } }, C.lau, 360, 2050, 1.25) + `<rect x="40" y="1500" width="640" height="300" rx="60" fill="#6a3a2a" stroke="#2a1410" stroke-width="10"/><rect x="40" y="1420" width="120" height="380" rx="50" fill="#7a4a34" stroke="#2a1410" stroke-width="10"/>`;
    return c.open + s + c.close + SHADE(720, 0.35) + tag("LAUDRUP: AT HOME", l - 6, 1720); }
  const k = l - kc, c = camBlock(k, len - kc, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  return c.open + bg("bgR2", "#4a3a5a", "#100a14") + tv(540, 1000, 1.8, l, tvPitch(l)) + c.close + SHADE(720, 0.3); }

// ---------- 5 · três placares virando: 0–0, 0–1, 2–1 → Dinamarca comemora ----------
function scoreCard(x, y, t, flip, col) { const sx = Math.cos(Math.PI * (1 - flip)); return `<g transform="translate(${x} ${y}) scale(${f2(Math.max(0.02, Math.abs(sx)))} 1)"><rect x="-150" y="-120" width="300" height="240" rx="20" fill="#14161c" stroke="${col}" stroke-width="8"/><text y="44" font-family="Barlow Condensed" font-weight="800" font-size="130" text-anchor="middle" fill="#f4f4f0">${flip > 0.5 ? t : ""}</text></g>`; }
function shGroup(l, len) { const kD = q(T.defeat) - S.grp, kF = q(T.france) - S.grp, fr = l >= kF + 10;
  if (fr) { const k = l - kF - 10, c = camBlock(k, len - kF - 10, [{ s0: 1.0, s1: 1.1 }], 540, 1300);
    let s = pitch("bgG2", ["#0b1a3a", "#2a4a8a"]) + [C.jen, C.dk3, C.vil].map((M, i) => whoV("front", { armL: [168, 4], armR: [168, 4], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, M, 260 + i * 280, 1900 - (i === 1 ? 0 : 40), i === 1 ? 1.1 : 0.95)).join("");
    return c.open + s + c.close + SHADE(720, 0.4) + board("DENMARK 2–1 FRANCE", k, 1700, YEL); }
  const c = camBlock(l, kF + 10, [{ s0: 1.0, s1: 1.1 }], 540, 1050);
  let s = bg("bgG", "#2a3a5a", "#080c16");
  s += scoreCard(220, 1050, "0–0", clamp(l / 8), "#9a9aa0") + scoreCard(540, 1050, "0–1", clamp((l - kD) / 8), "#ff6a6a") + scoreCard(860, 1050, "2–1", clamp((l - kF) / 8), YEL);
  s += ["vs ENG", "vs SWE", "vs FRA"].map((t, i) => `<text x="${220 + i * 320}" y="1260" font-family="Barlow Condensed" font-weight="800" font-size="56" text-anchor="middle" fill="#c8ccd4" opacity="${f2(clamp((l - [0, kD, kF][i]) / 8))}">${t}</text>`).join("");
  return c.open + s + c.close + SHADE(720, 0.3); }

// ---------- 6 · semifinal, pênaltis: Schmeichel defende o Van Basten → Van Basten com as mãos na cabeça ----------
function shSemi(l, len) { const kV = q(T.vb) - S.semi;
  if (l < kV) { const k = l, dive = BZ.out(clamp((k - (kV - 16)) / 8)), c = camBlock(k, kV, [{ s0: 1.0, s1: 1.15 }], 540, 1100);
    let s = pitch("bgP", ["#1a1a2a", "#3a3a6a"], ["#f07a1a", "#c8102e", "#f4f4f0", "#14161c"]) + `<path d="M140,1450 L140,800 L940,800 L940,1450" stroke="#f4f4f0" stroke-width="24" fill="none"/>`;
    s += `<g transform="rotate(${f2(-70 * dive)} 540 1500)">` + whoV("front", { armL: [lerp(60, 160, dive), 0], armR: [lerp(60, 160, dive), 0], handL: "open", handR: "open", face: { mouth: dive > 0.3 ? "shout" : "press", brow: 0.9 } }, C.sch, 540 - 120 * dive, 1500, 0.9) + `</g>`;
    s += ball(lerp(560, 260, clamp((k - (kV - 14)) / 8)), lerp(1700, 1050, clamp((k - (kV - 14)) / 8)), 34);
    return c.open + s + c.close + SHADE(720, 0.4) + tag("PENALTIES", k - 4, 1720); }
  const k = l - kV, c = camBlock(k, len - kV, [{ s0: 1.0, s1: 1.1 }], 540, 1000);
  let s = bg("bgP2", "#f07a1a", "#3a1404") + face(C.vb, { mouth: "o", brow: -0.8, look: [0, -4] }, l, { s: 2.6, hy: 780, armL: [150, 160], armR: [150, 160], handL: "open", handR: "open" });
  return c.open + s + c.close + SHADE(700, 0.4) + tag("SCHMEICHEL SAVES", k - 2, 1720, YEL); }

// ---------- 7 · final contra a campeã do mundo: Jensen chuta de longe → rede ----------
function shFinal(l, len) { const kJ = q(T.jensen) - S.fin;
  if (l < kJ) { const c = camBlock(l, kJ, [{ s0: 1.0, s1: 1.08 }], 540, 1300);
    let s = pitch("bgF", ["#0b1a3a", "#2a4a8a"]) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.ger, 760, 1880, 1.1) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.jen, 330, 1880, 1.1);
    return c.open + s + c.close + SHADE(720, 0.4) + board("THE FINAL · DEN vs GER", l, 1700); }
  return shot(l - kJ, len - kJ, { id: "bgF2", who: C.jen, kick: 6, fly: 12, tx: 700, bx: 600, s0: 1.1, s1: 1.18, arc: 0.8, keeper: C.sch.kit ? C.ger : C.ger, kx: 360 }) + board("1–0", l - kJ - 18, 1700, YEL); }

// ---------- 8 · duelo: Schmeichel × Buffon ----------
function shDuel(l, len) { const kc = Math.round(len * 0.5), sw = l >= kc, c = camBlock(sw ? l - kc : l, sw ? len - kc : kc, [{ s0: sw ? 1.6 : 1.0, s1: sw ? 1.7 : 1.1, x0: sw ? 30 : -40, x1: sw ? -30 : 40 }], 540, sw ? 1000 : 1100);
  let s = `<rect width="540" height="1920" fill="${sw ? "#7a0c1a" : "#c8102e"}"/><rect x="540" width="540" height="1920" fill="${sw ? "#14161c" : "#3a3d48"}"/>`;
  s += whoV("front", { armL: [60, 10], armR: [60, 10], handL: "open", handR: "open", face: { mouth: "shout", brow: 0.8 } }, C.sch, 270, 1980, 1.25) + whoV("front", { armL: [20, 10], armR: [20, 10], face: { mouth: "press", brow: 0.6 } }, C.buf, 810, 1980, 1.25);
  s += `<rect x="534" y="0" width="12" height="1920" fill="#f4f4f0"/>`;
  return c.open + s + c.close + tag("OR", l - 4, 1700, YEL); }

// ---------- 9 · Vilfort, 2–0 (freeze na bola entrando) → campeões → volta ao quadro 0 ----------
function shVilfort(l, len) { const kE = len - 30, kT = q(T.twonil) - S.vil;
  if (l >= kE) return shHook(l - kE, 30, { end: true });
  if (l < 40) { const fz = l >= 18 && l < 36; return shot(fz ? 18 : l < 18 ? l : l - 18, 40, { id: "bgV1", who: C.vil, kick: 6, fly: 14, tx: 420, bx: 640, s0: 1.15, s1: 1.25, arc: 0.4, keeper: C.ger, kx: 720, freeze: fz ? 0.86 : null }) + (l >= 18 ? board("2–0", l - 18, 1700, YEL) : ""); }
  const k = l - 40, c = camBlock(k, kE - 40, [{ s0: 1.0, s1: 1.12 }], 540, 1300);
  let s = pitch("bgV2", ["#0b1a3a", "#2a4a8a"]) + [C.jen, C.sch, C.vil].map((M, i) => whoV("front", { armL: [168, 4], armR: [168, 4], handL: "open", handR: "open", face: { mouth: "grin", eyes: "happy" } }, M, 260 + i * 280, 1900 - (i === 1 ? 0 : 40), i === 1 ? 1.1 : 0.95)).join("") + trophy(540, 820, 0.9, 4 * Math.sin(k * 0.3));
  for (let i = 0; i < 30; i++) { const R = rng(1500 + i), y = (R() * 1920 + k * (6 + R() * 6)) % 1920; s += `<rect x="${f2(R() * 1080)}" y="${f2(y)}" width="16" height="26" fill="${i % 3 ? "#c8102e" : "#f4f4f0"}" transform="rotate(${f2(k * 8 + i * 30)} ${f2(R() * 1080)} ${f2(y)})"/>`; }
  return c.open + s + c.close + SHADE(720, 0.4) + board("CHAMPIONS", k - 2, 1700, YEL); }

const S = { tab: q(SEG[1][0]) - 2, call: q(SEG[2][0]) - 2, beach: q(SEG[3][0]) - 2, lau: q(SEG[4][0]) - 2, grp: q(SEG[5][0]) - 2, semi: q(SEG[6][0]) - 2, fin: q(SEG[7][0]) - 2, duel: q(SEG[8][0]) - 2, vil: q(SEG[9][0]) - 2 };
export function frame(f) {
  resetSat(); FR = f; let sc = "", tx = "";
  const title = () => textStatic("NEVER QUALIFIED.", 1, { size: 112, y: 320, maxW: 900 }).replace(/#b8f135/gi, YEL) + textStatic("WON IT?", 99, { size: 112, y: 320 + 112, maxW: 900 });
  if (f < S.tab) { sc = shHook(f, S.tab); tx = title(); }
  else if (f < S.call) sc = shTable(f - S.tab, S.call - S.tab);
  else if (f < S.beach) sc = shCall(f - S.call, S.beach - S.call);
  else if (f < S.lau) sc = shBeach(f - S.beach, S.lau - S.beach);
  else if (f < S.grp) sc = shLaudrup(f - S.lau, S.grp - S.lau);
  else if (f < S.semi) sc = shGroup(f - S.grp, S.semi - S.grp);
  else if (f < S.fin) sc = shSemi(f - S.semi, S.fin - S.semi);
  else if (f < S.duel) sc = shFinal(f - S.fin, S.duel - S.fin);
  else if (f < S.vil) sc = shDuel(f - S.duel, S.vil - S.duel);
  else sc = shVilfort(f - S.vil, N - S.vil);
  if (f >= S.tab && f < S.vil) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += caption(f); }
  if (f >= S.vil) { const l = f - S.vil, kE = N - S.vil - 30; if (l < kE) { if (!process.env.FM_NOTEXT) sc += TOPB; tx += text(TXT[9].toUpperCase(), 3, l, { size: 70, x: 130, y: 320, maxW: 840, style: "blur", stagger: 1, out: kE - 6 }); } else tx += title(); }
  sc += `<rect width="1080" height="1920" fill="#040a24" fill-opacity="0.06"/>` + vig();
  if (process.env.FM_LAYER === "bg") return svgFrame(sc);
  if (process.env.FM_LAYER === "txt") return svgFrame(tx);
  return svgFrame(sc + tx);
}
