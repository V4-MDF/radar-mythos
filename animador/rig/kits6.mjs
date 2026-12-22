// lote 3 (dez/2026) — #22 trégua de Natal 1914 e #118 snood. Sem escudo, sem patrocinador, sem insígnia legível.
import { kit } from "./kits2.mjs";
const crew = (color, w = 9, inner) => ({ type: "crew", color, w, ...(inner ? { inner } : {}) });
const shorts = (base, trim, line = "#1a1a1a") => ({ base, sh: base, line, rim: "#ffffff", rimo: 0.2, shc: "#000", sho: 0.3, trim });
const sock = (base, band, line = "#1a1a1a") => ({ base, sh: base, line, band });
// túnica britânica 1914 (cáqui) e alemã (cinza-campo), calça e perneira da mesma cor
export const KHAKI14 = kit({ base: "#8a7a4e", line: "#3a321c", shc: "#1e1a0c", sho: 0.28, hem: "#7a6c44", collar: crew("#7a6c44", 10), cuff: "#7a6c44",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#7a6c44", "#7a6c44", "#3a321c"), sock: sock("#6a5e3c", "#5a5034", "#2a2414") });
export const FGREY14 = kit({ base: "#6e7462", line: "#2a2e22", shc: "#14160f", sho: 0.28, hem: "#626856", collar: crew("#8a2a24", 10), cuff: "#8a2a24",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#5e6454", "#5e6454", "#2a2e22"), sock: sock("#3a3a34", "#2a2a24", "#14140f") });
// Man City 2010 (azul-celeste liso) para o #118
export const SKY10 = kit({ base: "#8ec5ea", line: "#2a5a7a", shc: "#0e2a40", sho: 0.24, hem: "#7ab4da", collar: crew("#f4f4f0", 8), cuff: "#8ec5ea",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#f4f4f0", "#8ec5ea", "#7a8290"), sock: sock("#1c2a44", "#8ec5ea", "#000") });
// #72 · Euro 92 (lisas, sem escudo): Dinamarca vermelha, Holanda laranja, Alemanha branca, França azul
export const DEN92 = kit({ base: "#c8102e", line: "#4a0610", shc: "#1a0004", sho: 0.26, hem: "#b00e28", collar: crew("#f4f4f0", 9), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#f4f4f0", "#c8102e", "#7a8290"), sock: sock("#c8102e", "#f4f4f0", "#4a0610") });
export const NED92 = kit({ base: "#f07a1a", line: "#6a2a00", shc: "#2a1000", sho: 0.24, hem: "#d86a10", collar: crew("#f4f4f0", 8), cuff: "#f07a1a",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#f4f4f0", "#f07a1a", "#7a8290"), sock: sock("#f07a1a", "#f4f4f0", "#6a2a00") });
export const GER92 = kit({ base: "#f6f6f3", line: "#6b7079", shc: "#1d2430", sho: 0.16, hem: "#e1e2e5", collar: crew("#14161c", 8), cuff: "#14161c",
  name: "", number: " ", numStyle: { fill: "#111" }, shorts: shorts("#14161c", "#f6f6f3", "#000"), sock: sock("#f6f6f3", "#14161c", "#6b7079") });
export const FRA92 = kit({ base: "#1f3f9a", line: "#0a1640", shc: "#050a20", sho: 0.26, hem: "#1a3688", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#f4f4f0", "#1f3f9a", "#7a8290"), sock: sock("#d8263a", "#f4f4f0", "#4a0610") });
// #111 · Inter 2000 (listras azul e preta lisas, sem escudo), Lazio celeste, Brasil 2002 amarelo liso, Alemanha 2002 branca
import { rect } from "./kits2.mjs";
const intStripes = [-1.3, -0.82, -0.34, 0.14, 0.62, 1.1].map((x) => ({ pts: rect(x, x + 0.24, -0.3, 1.3), fill: "#111216" }));
export const INT00 = kit({ base: "#1f4fc0", line: "#0b1f5a", shc: "#06123a", sho: 0.26, hem: "#1a44a8", collar: crew("#111216", 8), cuff: "#111216",
  front: intStripes, back: intStripes, side: intStripes, name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#111216", "#1f4fc0", "#000"), sock: sock("#111216", "#1f4fc0", "#000") });
export const LAZ00 = kit({ base: "#8ec5ea", line: "#2a5a7a", shc: "#0e2a40", sho: 0.24, hem: "#7ab4da", collar: crew("#f4f4f0", 8), cuff: "#f4f4f0",
  name: "", number: " ", numStyle: { fill: "#fff" }, shorts: shorts("#f4f4f0", "#8ec5ea", "#7a8290"), sock: sock("#f4f4f0", "#8ec5ea", "#7a8290") });
export const BRA02 = kit({ base: "#f7d117", line: "#6b5a00", shc: "#3a2a00", sho: 0.2, hem: "#dcb800", collar: crew("#009b3a", 9), cuff: "#009b3a",
  name: "", number: " ", numStyle: { fill: "#1f4fc0" }, shorts: shorts("#1f4fc0", "#f4f4f0", "#0b1f5a"), sock: sock("#f4f4f0", "#1f4fc0", "#8a8a86") });
