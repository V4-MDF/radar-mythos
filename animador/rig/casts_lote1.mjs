// Elencos do lote 1 (roteiros 7–18): traços de fotos da época sobre o rosto estilizado do rig.
import { BVB2223, MUN0304, BAR1617 } from "./kits2.mjs";
import { M0523, SCP0203, RMA1617 } from "./kits3.mjs";
import { PSG1314, AND1314, BRA50, URU50, BRA54, ZAI74, REF74, JUV0809, JUV0809C, RMA0809, CMR90, COL90, CAR99, PLY99, TEE_CREAM, SHIRT_DAD, BRA58, SWE58, MIL63W, MIL03W, MILHOME, MILHOME3, GRA92, BAR0405, CARDIGAN, TRACK, BRA14NEY, BRA14, BRA14C, GER14A, HOODIE, POR22, POR22CR, POR22GR, SUI22A, FRA31, ENG31, BRA70, ENG70, FRA02, KOR02, POR16CR, POR16CRX, POR16ED, POR16N, FRA16, MEDIC, ARG66, ENG66, REF66, FRA06Z, FRA06, ITA06, ENG06, WHT94, BRA94, ITA82, WHU96, WHU96_16, WHU96_10, KITMAN, REDG, BRA02A, BRA02A0, NOR9, SKY9, RED7, TEENAVY, CRO98AZ, SEN02, LIV05C, DEP04, ARG22, THOBE } from "./kits5.mjs";
import { BAR8283, RMA8283, MUN9899, BAY99, BAY2223, TEE_YEL, COACH, SUIT, REF, gk, POR04, POR16, GRE04, BRA21, ARG21 } from "./kits4.mjs";
import { player } from "./chars.mjs";
import { KHAKI14, FGREY14, SKY10, DEN92, NED92, GER92, FRA92, INT00, LAZ00, BRA02 } from "./kits6.mjs";
const team = (kit, list) => Object.fromEntries(Object.entries(list).map(([k, t]) => [k, { kit, ...t }]));
export const CASTS_L1 = {
  r5_dortmund: { title: "DORTMUND × MAINZ · 27/05/2023 · AS CAMISETAS JÁ IMPRESSAS", groups: [
    ["Borussia Dortmund 2022-23", team(BVB2223, {
      bellingham: { skin: "morena", hair: "preto", style: "curto", number: "22", name: "BELLINGHAM", note: "lesionado, no banco" },
      haller: { skin: "retinta", hair: "preto", style: "raspado", beard: "barba", build: { arm: 1.15 }, number: "9", name: "HALLER", note: "pênalti defendido" },
      sule: { skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: { arm: 1.2 }, number: "25", name: "SÜLE", note: "empate aos 96'" },
      reus: { skin: "clara", hair: "claro", style: "curto", beard: "rala", number: "11", name: "REUS" },
      kobel: { kit: gk("#7a3fd0", "#1b1d22"), skin: "clara", hair: "loiro", style: "curto", number: "1", name: "KOBEL" },
      guerreiro: { skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "13", name: "GUERREIRO" },
      adeyemi: { skin: "negra", hair: "preto", style: "curto", number: "27", name: "ADEYEMI" } })],
    ["Mainz 2022-23", team(M0523, {
      hancheolsen: { label: "HANCHE-OLSEN", skin: "clara", hair: "loiro", style: "curto", number: "25", note: "cabeceio aos 15'" },
      onisiwo: { label: "ONISIWO", skin: "negra", hair: "preto", style: "raspado", number: "9", note: "cabeceio aos 24'" },
      m3: { label: "MAINZ 8", skin: "clara", hair: "castanho", style: "medio", number: "8" },
      m4: { label: "MAINZ 7", skin: "media", hair: "escuro", style: "curto", beard: "rala", number: "7" },
      zentner: { label: "ZENTNER", kit: gk("#1f9a5a", "#1b1d22"), skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "27", note: "defende o pênalti" } })],
    ["fora de campo e tela dividida", {
      terzic: { label: "TERZIĆ", kit: COACH, skin: "clara", hair: "escuro", style: "curto", beard: "rala", note: "técnico, chora na frente da torcida" },
      fa: { label: "TORCEDOR 1", kit: TEE_YEL, skin: "clara", hair: "castanho", style: "medio", beard: "barba", note: "torcedor com a camiseta de campeão" },
      fb: { label: "TORCEDOR 2", kit: TEE_YEL, skin: "negra", hair: "preto", style: "raspado", note: "torcedor" },
      fc: { label: "TORCEDORA 3", kit: TEE_YEL, skin: "clara", hair: "loiro", style: "longo", note: "torcedora" },
      musiala: { label: "MUSIALA", kit: BAY2223, skin: "morena", hair: "preto", style: "curto", number: "42", note: "Bayern, gol aos 89' (outro estádio)" } }] ] },

  r4_maradona: { title: "REAL MADRID × BARCELONA · 26/06/1983 · ELE ESPEROU", groups: [
    ["Barcelona 1982-83", team(BAR8283, {
      maradona: { label: "MARADONA", skin: "media", hair: "preto", build: { arm: 1.1 }, number: "10", note: "cacheado, baixo e forte; canhoto" },
      carrasco: { label: "CARRASCO", skin: "clara", hair: "castanho", style: "medio", number: "11", note: "Lobo Carrasco, o passe" },
      schuster: { label: "SCHUSTER", skin: "clara", hair: "loiro", style: "medio", number: "8", note: "Schuster" } })],
    ["Real Madrid 1982-83", team(RMA8283, {
      juanjose: { label: "JUAN JOSÉ", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", number: "2", note: "Juan José, bate na trave" },
      agustin: { label: "AGUSTÍN", kit: gk("#f4f4f0", "#4b2a6e"), skin: "media", hair: "preto", style: "medio", beard: "bigode", number: "1", note: "Agustín, goleiro driblado" },
      real6: { label: "ZAGUEIRO 6", skin: "clara", hair: "castanho", style: "medio", beard: "bigode", number: "6" },
      real9: { label: "REAL 9", skin: "media", hair: "escuro", style: "curto", number: "9" } })] ] },

  r2_united99: { title: "MAN UTD × BAYERN · 26/05/1999 · ELE ESTAVA NO ELEVADOR", groups: [
    ["Manchester United 1998-99", team(MUN9899, {
      sheringham: { skin: "clara", hair: "castanho", style: "curto", number: "10", name: "SHERINGHAM", note: "empate aos 91'" },
      solskjaer: { skin: "clara", hair: "loiro", style: "curto", number: "20", name: "SOLSKJÆR", note: "virada aos 93'" },
      beckham: { skin: "clara", hair: "loiro", style: "medio", number: "7", name: "BECKHAM", note: "bate os escanteios" },
      yorke: { skin: "negra", hair: "preto", style: "raspado", number: "19", name: "YORKE" },
      schmeichel: { kit: gk("#2f8a4a", "#141414"), skin: "clara", hair: "loiro", style: "curto", build: { arm: 1.15 }, number: "1", name: "SCHMEICHEL" } })],
    ["Bayern 1998-99", team(BAY99, {
      basler: { skin: "clara", hair: "castanho", style: "curto", beard: "rala", number: "20", name: "SALIHAMIDŽIĆ", note: "entrou aos 89' (no lugar de Basler)" },
      matthaus: { skin: "clara", hair: "castanho", style: "medio", number: "16", name: "FINK", note: "entrou aos 80' (no lugar de Matthäus)" },
      kuffour: { skin: "retinta", hair: "preto", style: "raspado", number: "4", name: "KUFFOUR", note: "chora no gramado" },
      kahn: { kit: gk("#2f8f5a", "#141414"), skin: "clara", hair: "loiro", style: "espetado", number: "1", name: "KAHN" } })],
    ["tribuna e arbitragem", {
      johansson: { label: "JOHANSSON", kit: SUIT("#1f3f7a"), skin: "clara", hair: "grisalho", style: "calvo", build: { arm: 1.05 }, note: "presidente da UEFA, alto" },
      charlton: { label: "CHARLTON", kit: SUIT("#c8102e", "#22252b"), skin: "clara", hair: "grisalho", style: "medio", note: "Bobby Charlton" },
      collina: { label: "COLLINA", kit: REF, skin: "clara", hair: "grisalho", style: "careca", note: "árbitro" } }] ] },
};
CASTS_L1.r8_portugal = { title: "PORTUGAL × GRÉCIA · EURO 2004 · O MESMO TIME DUAS VEZES", groups: [
  ["Portugal 2004", team(POR04, {
    ronaldo: { label: "RONALDO 19", skin: "media", hair: "castanho", style: "espetado", number: "17", note: "19 anos, magro, mechas claras" },
    figo: { label: "FIGO", skin: "clara", hair: "escuro", style: "medio", beard: "rala", number: "7" },
    costinha: { label: "COSTINHA", skin: "media", hair: "escuro", style: "raspado", number: "6" },
    carvalho: { label: "R. CARVALHO", skin: "clara", hair: "escuro", style: "curto", number: "16" },
    ricardo: { kit: gk("#1b1d22", "#c8102e"), label: "RICARDO", skin: "clara", hair: "escuro", style: "raspado", number: "1" } })],
  ["Grécia 2004", team(GRE04, {
    charisteas: { label: "CHARISTEAS", skin: "clara", hair: "escuro", style: "curto", number: "9", build: { arm: 1.08 }, note: "cabeceio aos 57'" },
    basinas: { label: "BASINAS", skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "6", note: "bate o escanteio" },
    zagorakis: { label: "ZAGORAKIS", skin: "clara", hair: "escuro", style: "careca", number: "7" },
    dellas: { label: "DELLAS", skin: "clara", hair: "loiro", style: "medio", number: "5" },
    nikopolidis: { kit: gk("#2f8f5a", "#141414"), label: "NIKOPOLIDIS", skin: "clara", hair: "grisalho", style: "curto", number: "1" } })],
  ["2016", { ronaldo16: { kit: POR16, label: "RONALDO 31", skin: "media", hair: "castanho", style: "espetado", number: "7", build: { arm: 1.12 } } }] ] };
CASTS_L1.r6_brasil = { title: "BRASIL × ARGENTINA · 10/07/2021 · ELE ABRAÇOU O VENCEDOR", groups: [
  ["Brasil 2021", team(BRA21, {
    neymar: { label: "NEYMAR", skin: "media", hair: "castanho", style: "curto", number: "10", name: "NEYMAR JR", note: "chora de joelhos" },
    casemiro: { label: "CASEMIRO", skin: "media", hair: "preto", style: "raspado", beard: "rala", number: "5" },
    lodi: { label: "RENAN LODI", skin: "clara", hair: "escuro", style: "curto", number: "6" },
    marquinhos: { label: "MARQUINHOS", skin: "media", hair: "preto", style: "curto", beard: "rala", number: "4" },
    richarlison: { label: "RICHARLISON", skin: "negra", hair: "preto", style: "raspado", number: "7" },
    ederson: { kit: gk("#2f8f5a", "#141414"), label: "EDERSON", skin: "clara", hair: "loiro", style: "raspado", beard: "barba", number: "23", note: "encoberto aos 22'" } })],
  ["Argentina 2021", team(ARG21, {
    messi: { label: "MESSI", skin: "clara", hair: "castanho", style: "curto", beard: "barba", number: "10", name: "MESSI", note: "primeiro título pela seleção" },
    dimaria: { label: "DI MARÍA", skin: "clara", hair: "castanho", style: "medio", number: "11", name: "DI MARÍA", note: "encobre o goleiro aos 22'" },
    depaul: { label: "DE PAUL", skin: "clara", hair: "castanho", style: "medio", beard: "barba", number: "7", name: "DE PAUL", note: "o lançamento" },
    otamendi: { label: "OTAMENDI", skin: "clara", hair: "escuro", style: "curto", beard: "barba", number: "19" },
    dibumartinez: { kit: gk("#6f7682", "#141414"), label: "E. MARTÍNEZ", skin: "clara", hair: "escuro", style: "raspado", beard: "rala", number: "23" } })] ] };
CASTS_L1.r1_adriano = { title: "BRASIL × ARGENTINA · LIMA · 25/07/2004 · NOVE DIAS DEPOIS", groups: [
  ["Brasil 2004", team(BRA21, {
    adriano: { label: "ADRIANO", skin: "negra", hair: "preto", style: "raspado", number: "7", name: "ADRIANO", note: "empata aos 93', bate na disputa" },
    alex: { label: "ALEX", skin: "clara", hair: "castanho", style: "curto", number: "10" },
    luisfabiano: { label: "LUÍS FABIANO", skin: "media", hair: "preto", style: "raspado", beard: "rala", number: "9" },
    juan: { label: "JUAN", skin: "negra", hair: "preto", style: "raspado", number: "3" },
    juliocesar: { kit: gk("#2f8f5a", "#141414"), label: "JÚLIO CÉSAR", skin: "media", hair: "preto", style: "raspado", number: "1" } })],
  ["Argentina 2004", team(ARG21, {
    ayala: { label: "AYALA", skin: "clara", hair: "escuro", style: "medio", number: "2" },
    heinze: { label: "HEINZE", skin: "clara", hair: "escuro", style: "raspado", number: "6" },
    lucho: { label: "L. GONZÁLEZ", skin: "clara", hair: "escuro", style: "medio", number: "8" },
    abbondanzieri: { kit: gk("#6f7682", "#141414"), label: "ABBONDANZIERI", skin: "clara", hair: "escuro", style: "curto", number: "1" } })] ] };
CASTS_L1.r7_ronaldo = { title: "SPORTING × MAN UTD · LISBOA · 06/08/2003 · O 28 VIROU 7", groups: [
  ["Sporting 2003", { ronaldo28: { kit: SCP0203, label: "RONALDO 18", skin: "media", hair: "castanho", style: "espetado", number: "28", note: "18 anos, magro" } }],
  ["Man Utd 2003-04", team(MUN0304, {
    ronaldo7: { label: "RONALDO 7", skin: "media", hair: "castanho", style: "espetado", number: "7", name: "RONALDO" },
    oshea: { label: "O'SHEA", skin: "clara", hair: "castanho", style: "curto", number: "22" },
    silvestre: { label: "SILVESTRE", skin: "negra", hair: "preto", style: "raspado", number: "27" },
    ferdinand: { label: "FERDINAND", skin: "negra", hair: "preto", style: "raspado", number: "6" },
    best: { label: "BEST", skin: "clara", hair: "escuro", style: "medio", number: " ", name: "BEST" },
    cantona: { label: "CANTONA", skin: "clara", hair: "escuro", style: "curto", number: " ", name: "CANTONA" },
    beckham: { label: "BECKHAM", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "BECKHAM" } })] ] };
CASTS_L1.r3_zlatan = { title: "ANDERLECHT × PSG · BRUXELAS · 23/10/2013 · APLAUDIDO PELO RIVAL", groups: [
  ["PSG 2013-14", team(PSG1314, {
    zlatan: { label: "IBRAHIMOVIĆ", skin: "clara", hair: "escuro", style: "coque", beard: "barba", build: { arm: 1.05 }, number: "10", name: "IBRAHIMOVIĆ", note: "alto, coque, quatro gols" },
    cavani: { label: "CAVANI", skin: "media", hair: "preto", style: "longo", beard: "rala", number: "9" },
    psg2: { label: "PSG 14", skin: "clara", hair: "castanho", style: "curto", number: "14" } })],
  ["Anderlecht 2013-14", team(AND1314, {
    and4: { label: "ZAGUEIRO 4", skin: "negra", hair: "preto", style: "raspado", number: "4" },
    and5: { label: "ZAGUEIRO 5", skin: "clara", hair: "castanho", style: "curto", number: "5" },
    and8: { label: "VOLANTE 8", skin: "media", hair: "escuro", style: "curto", beard: "rala", number: "8" },
    proto: { label: "PROTO", kit: gk("#f08a24", "#1b1d22"), skin: "clara", hair: "escuro", style: "raspado", beard: "rala", number: "1", note: "goleiro" } })] ] };
CASTS_L1.p1_maracanazo = { title: "BRASIL × URUGUAI · MARACANÃ · 16/07/1950 · O SILÊNCIO", groups: [
  ["Brasil 1950", team(BRA50, {
    friaca: { label: "FRIAÇA", skin: "clara", hair: "escuro", style: "curto", note: "gol aos 47'" },
    zizinho: { label: "ZIZINHO", skin: "negra", hair: "preto", style: "raspado" },
    ademir: { label: "ADEMIR", skin: "media", hair: "preto", style: "curto" },
    bigode: { label: "BIGODE", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", note: "lateral que marcava Ghiggia" },
    juvenal: { label: "JUVENAL", skin: "media", hair: "preto", style: "curto" },
    barbosa: { label: "BARBOSA", kit: gk("#3a3d44", "#1b1b1b"), skin: "negra", hair: "preto", style: "raspado", note: "goleiro" } })],
  ["Uruguai 1950", team(URU50, {
    ghiggia: { label: "GHIGGIA", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", note: "ponta-direita, gol aos 79'" },
    schiaffino: { label: "SCHIAFFINO", skin: "clara", hair: "escuro", style: "curto", note: "gol aos 66'" },
    varela: { label: "OBDULIO VARELA", skin: "morena", hair: "preto", style: "curto", note: "capitão" },
    maspoli: { label: "MÁSPOLI", kit: gk("#1b1b1b", "#7fb8e6"), skin: "clara", hair: "escuro", style: "curto", note: "goleiro" } })],
  ["Brasil 1954", team(BRA54, {
    y1: { label: "BRASIL 54 · 1", skin: "negra", hair: "preto", style: "raspado" },
    y2: { label: "BRASIL 54 · 2", skin: "clara", hair: "escuro", style: "curto" },
    y3: { label: "BRASIL 54 · 3", skin: "media", hair: "preto", style: "curto" } })] ] };
CASTS_L1.p2_mwepu = { title: "BRASIL × ZAIRE · GELSENKIRCHEN · 22/06/1974 · A FALTA", groups: [
  ["Zaire 1974", team(ZAI74, {
    mwepu: { label: "MWEPU ILUNGA", skin: "negra", hair: "preto", style: "afro", number: "2", note: "zagueiro, sai da barreira" },
    z5: { label: "ZAIRE 5", skin: "negra", hair: "preto", style: "afro", beard: "bigode", number: "5" },
    z6: { label: "ZAIRE 6", skin: "negra", hair: "preto", style: "curto", number: "6" },
    z8: { label: "ZAIRE 8", skin: "negra", hair: "preto", style: "afro", number: "8" },
    z10: { label: "ZAIRE 10", skin: "negra", hair: "preto", style: "medio", beard: "bigode", number: "10" },
    kazadi: { label: "KAZADI", kit: gk("#e86f2a", "#1b1b1b"), skin: "negra", hair: "preto", style: "curto", number: "1", note: "goleiro" } })],
  ["Brasil 1974", team(BRA54, {
    rivellino: { label: "RIVELLINO", skin: "media", hair: "escuro", style: "medio", beard: "bigode", number: " " },
    jairzinho: { label: "JAIRZINHO", skin: "negra", hair: "preto", style: "afro", number: " " } })],
  ["Arbitragem", team(REF74, { ref: { label: "ÁRBITRO", skin: "clara", hair: "escuro", style: "curto", number: " " } })] ] };
CASTS_L1.p3_delpiero = { title: "REAL MADRID × JUVENTUS · BERNABÉU · 05/11/2008 · APLAUDIDO", groups: [
  ["Juventus 2008-09", team(JUV0809, {
    delpiero: { label: "DEL PIERO", skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "10", name: "DEL PIERO", note: "capitão, dois gols" },
    delpieroC: { label: "DEL PIERO (CAPITÃO)", kit: JUV0809C, skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: "10", name: "DEL PIERO", note: "capitão, dois gols" },
    juv8: { label: "JUVENTUS 8", skin: "clara", hair: "castanho", style: "curto", number: "8" },
    juv9: { label: "JUVENTUS 9", skin: "media", hair: "preto", style: "raspado", number: "9" } })],
  ["Real Madrid 2008-09", team(RMA0809, {
    rm4: { label: "MADRID 4", skin: "clara", hair: "castanho", style: "medio", number: " " },
    rm3: { label: "MADRID 3", skin: "media", hair: "preto", style: "raspado", number: " " },
    rm5: { label: "MADRID 5", skin: "clara", hair: "escuro", style: "curto", number: " " },
    rm12: { label: "MADRID 12", skin: "media", hair: "preto", style: "medio", number: " " },
    casillas: { label: "GOLEIRO", kit: gk("#2d6b3a", "#141414"), skin: "clara", hair: "escuro", style: "curto", beard: "rala", number: " ", note: "goleiro" } })] ] };
export const castL1 = (v) => Object.fromEntries(CASTS_L1[v].groups.flatMap(([, g]) => Object.entries(g).map(([k, t]) => [k, player(t.kit, t)])));
// sem nome nas costas (antes da revelação): só o número
// #49 · Portugal 6–1 Suíça · Lusail · 06/12/2022 · Ronaldo começa no banco; Gonçalo Ramos (21) faz hat-trick na 1ª partida como titular
CASTS_L1.p49_ronaldo = { title: "PORTUGAL × SUÍÇA · COPA 2022 · RONALDO NO BANCO", groups: [
  ["Portugal 2022", team(POR22, {
    ronaldo: { kit: POR22CR, label: "RONALDO (37)", skin: "media", hair: "escuro", style: "curto", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "no banco, braços cruzados" },
    ramos: { kit: POR22GR, label: "GONÇALO RAMOS (21)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "1ª vez titular, hat-trick" },
    por2: { label: "PORTUGAL 2", skin: "media", hair: "preto", style: "curto", beard: "barba", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    por3: { label: "PORTUGAL 3", skin: "clara", hair: "castanho", style: "medio", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } } })],
  ["Suíça 2022", team(SUI22A, {
    sui1: { label: "SUÍÇA 1", skin: "clara", hair: "castanho", style: "curto", beard: "rala", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    sui2: { label: "SUÍÇA 2", skin: "negra", hair: "preto", style: "raspado", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } },
    sommer: { kit: gk("#2b2f38", "#f2c400"), label: "GOLEIRO SUÍÇO", skin: "clara", hair: "castanho", style: "curto", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 } } })],
  ["arbitragem", { bandeira: { kit: REF, label: "ASSISTENTE", skin: "media", hair: "preto", style: "raspado", build: { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 }, note: "bandeira de impedimento" } }] ] };

// #52 · por que os jogadores trocam de camisa: França 5–2 Inglaterra (Colombes, 1931) · Pelé e Bobby Moore (Guadalajara, 1970)
const AD52 = { head: 0.8, arm: 1.2, sx: 1.16, sy: 1.22, adult: 1 };
CASTS_L1.p52_troca = { title: "TROCA DE CAMISAS · 1931 E 1970", groups: [
  ["França 1931", team(FRA31, {
    fr1: { label: "FRANÇA 1", skin: "clara", hair: "escuro", style: "curto", beard: "bigode", build: AD52 },
    fr2: { label: "FRANÇA 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    fr3: { label: "FRANÇA 3", skin: "media", hair: "preto", style: "curto", build: AD52 } })],
  ["Inglaterra 1931", team(ENG31, {
    en1: { label: "INGLATERRA 1", skin: "clara", hair: "loiro", style: "curto", build: AD52 } })],
  ["1970", {
    pele: { kit: BRA70, label: "PELÉ (29)", skin: "negra", hair: "preto", style: "curto", build: AD52, note: "Brasil 1–0 Inglaterra, Guadalajara" },
    moore: { kit: ENG70, label: "BOBBY MOORE (29)", skin: "clara", hair: "loiro", style: "curto", build: AD52, note: "capitão da Inglaterra" },
    peleT: { kit: ENG70, label: "PELÉ COM A 6", skin: "negra", hair: "preto", style: "curto", build: AD52 },
    mooreT: { kit: BRA70, label: "MOORE COM A 10", skin: "clara", hair: "loiro", style: "curto", build: AD52 } }] ] };

// #24 · Part 2 de 1999: Matthäus (38) pede para sair aos 80'; do banco, vê o United virar nos acréscimos (Camp Nou, 26/05/1999)
CASTS_L1.p24_matthaus = { title: "MAN UTD × BAYERN · 1999 · MATTHÄUS PEDE PARA SAIR", groups: [
  ["Bayern 1998-99", team(BAY99, {
    lothar: { label: "MATTHÄUS (38)", skin: "clara", hair: "castanho", style: "medio", number: " ", name: "", build: AD52, note: "líbero, campeão do mundo em 1990" },
    by2: { label: "BAYERN 2", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 },
    kahn: { kit: gk("#2f8f5a", "#141414"), label: "KAHN", skin: "clara", hair: "loiro", style: "espetado", number: " ", name: "", build: AD52 } })],
  ["Manchester United 1998-99", team(MUN9899, {
    mu1: { label: "UNITED 1", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 },
    mu2: { label: "UNITED 2", skin: "negra", hair: "preto", style: "raspado", number: " ", name: "", build: AD52 },
    mu3: { label: "UNITED 3", skin: "clara", hair: "castanho", style: "curto", number: " ", name: "", build: AD52 },
    schmeichel: { kit: gk("#2f8a4a", "#141414"), label: "SCHMEICHEL", skin: "clara", hair: "loiro", style: "curto", number: " ", name: "", build: AD52 } })] ] };

// #39 · Zidane na Copa de 2002: lesão na coxa no amistoso contra a Coreia do Sul (Suwon, 26/05/2002); França cai na fase de grupos sem marcar gol
CASTS_L1.p39_zidane = { title: "FRANÇA 2002 · O REI MACHUCADO", groups: [
  ["França 2002", team(FRA02, {
    zidane: { label: "ZIDANE (29)", skin: "media", hair: "escuro", style: "careca", build: AD52, note: "coxa esquerda" },
    fr2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", number: " ", build: AD52 },
    fr3: { label: "FRANÇA 3", skin: "clara", hair: "castanho", style: "curto", number: " ", build: AD52 },
    fr4: { label: "FRANÇA 4", skin: "media", hair: "preto", style: "curto", beard: "rala", number: " ", build: AD52 } })],
  ["Coreia do Sul 2002", team(KOR02, {
    kr1: { label: "COREIA 1", skin: "clara", hair: "preto", style: "curto", build: AD52 } })] ] };

// #17 · final da Euro 2016 (Saint-Denis, 10/07/2016): Ronaldo sai de maca aos 25', vira "técnico" na beira do campo; Éder decide aos 109'
CASTS_L1.p17_euro16 = { title: "PORTUGAL × FRANÇA · FINAL DA EURO 2016", groups: [
  ["Portugal 2016", team(POR16N, {
    ronaldo: { kit: POR16CR, label: "RONALDO (31)", skin: "media", hair: "castanho", style: "espetado", build: AD52, note: "capitão, joelho esquerdo" },
    ronaldoX: { kit: POR16CRX, label: "RONALDO SEM BRAÇADEIRA", skin: "media", hair: "castanho", style: "espetado", build: AD52 },
    eder: { kit: POR16ED, label: "ÉDER (28)", skin: "negra", hair: "preto", style: "curto", beard: "rala", build: AD52, note: "entrou no 2º tempo, gol aos 109'" },
    por2: { label: "PORTUGAL 2", skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: AD52 },
    por3: { label: "PORTUGAL 3", skin: "media", hair: "preto", style: "raspado", build: AD52 },
    santos: { kit: SUIT("#1f2a44", "#2a2d34"), label: "TÉCNICO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 } })],
  ["França 2016", team(FRA16, {
    fra1: { label: "FRANÇA 1", skin: "clara", hair: "castanho", style: "raspado", beard: "barba", build: AD52, note: "o choque no joelho" },
    fra2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    gkF: { kit: gk("#2b2f38", "#9aa3b2", " "), label: "GOLEIRO FRANCÊS", skin: "clara", hair: "escuro", style: "curto", build: AD52 } })],
  ["equipe médica", team(MEDIC, {
    med1: { label: "MÉDICO 1", skin: "clara", hair: "escuro", style: "curto", build: AD52 },
    med2: { label: "MÉDICO 2", skin: "media", hair: "preto", style: "raspado", build: AD52 } })] ] };

// #77 · origem dos cartões: Inglaterra × Argentina (Wembley, 23/07/1966), o capitão argentino expulso não sai · Ken Aston no semáforo de Londres
CASTS_L1.p77_cartoes = { title: "WEMBLEY 1966 · O SEMÁFORO DE KEN ASTON", groups: [
  ["Argentina 1966", team(ARG66, { capt: { label: "CAPITÃO ARGENTINO", skin: "media", hair: "preto", style: "curto", build: { ...AD52, sy: 1.3 }, note: "alto, braçadeira" } })],
  ["Inglaterra 1966", team(ENG66, { eng1: { label: "INGLATERRA 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 }, eng2: { label: "INGLATERRA 2", skin: "clara", hair: "loiro", style: "calvo", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "escuro", style: "calvo", build: AD52, note: "baixo, careca" },
    aston: { kit: SUIT("#2a2d34", "#2f333b"), label: "KEN ASTON", skin: "clara", hair: "escuro", style: "curto", build: AD52, note: "chefe dos árbitros, de terno" } }] ] };

// #79 · Pickles (1966): o dono que passeia com o collie no sul de Londres (não identificável), de sobretudo
CASTS_L1.p79_pickles = { title: "PICKLES · A TAÇA ROUBADA (1966)", groups: [
  ["Londres 1966", { dono: { kit: SUIT("#5a4632", "#4a3a2a"), label: "O DONO", skin: "clara", hair: "escuro", style: "curto", build: AD52, note: "sobretudo, passeio com o cão" },
    guarda: { kit: SUIT("#1b2a4e", "#16203c"), label: "POLICIAL", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };

// #74 · Ronaldinho: 5 coisas — Brasil (amarela, 10) no close · Barcelona 2004-05 (Ronaldinho 10, Messi 30 de costas) · o menino do futsal
const RON = { label: "RONALDINHO", skin: "negra", hair: "preto", style: "longo", build: AD52, note: "cabelo comprido preso com faixa, sorriso largo" };
CASTS_L1.p74_ronaldinho = { title: "RONALDINHO · 5 COISAS", groups: [
  ["Brasil", { ron: { ...RON, kit: BRA70 } }],
  ["Barcelona 2004-05", team(BAR0405, { ronB: { ...RON, number: "10" }, messi30: { label: "MESSI (17)", skin: "clara", hair: "castanho", style: "medio", number: "30", build: AD52, note: "de costas, 1º gol oficial (01/05/2005)" },
    bar3: { label: "BARÇA 3", skin: "clara", hair: "escuro", style: "curto", number: " ", build: AD52 } })],
  ["adversário", { gkA: { kit: gk("#2b2f38", "#f2c400", " "), label: "GOLEIRO", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }],
  ["infância", { kid: { kit: TEE_YEL, label: "O MENINO (13)", skin: "negra", hair: "preto", style: "curto", build: { head: 1.0 }, note: "criança" } }] ] };

// #18 · Zidane, final da Copa 2006 (Berlim, 09/07/2006): último jogo; cavadinha aos 7', cabeçada defendida, expulsão na prorrogação, passa ao lado da taça
CASTS_L1.p18_zidane06 = { title: "FRANÇA × ITÁLIA · BERLIM 2006 · O ÚLTIMO JOGO", groups: [
  ["França 2006", team(FRA06, { zidane: { kit: FRA06Z, label: "ZIDANE (34)", skin: "media", hair: "escuro", style: "careca", build: AD52, note: "capitão, último jogo" },
    fr2: { label: "FRANÇA 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 } })],
  ["Itália 2006", team(ITA06, { def: { label: "ZAGUEIRO ITALIANO", skin: "clara", hair: "escuro", style: "raspado", beard: "barba", build: { ...AD52, sy: 1.25 }, note: "alto; não identificável" },
    it2: { label: "ITÁLIA 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    gkI: { kit: gk("#2b2f38", "#9aa3b2", " "), label: "GOLEIRO ITALIANO", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "castanho", style: "calvo", build: AD52 } }] ] };

// #75 · ranking: as 5 comemorações mais malucas (Crouch 2006 · Klinsmann 1994 · Bebeto 1994 · Tardelli 1982 · Milla 1990). Só o protagonista de cada item é parecido; o resto é genérico.
CASTS_L1.p75_comemora = { title: "RANKING · 5 COMEMORAÇÕES", groups: [
  ["#5 Inglaterra 2006", team(ENG06, { crouch: { label: "CROUCH (25)", skin: "clara", hair: "castanho", style: "raspado", build: { ...AD52, sx: 0.98, sy: 1.42 }, note: "muito alto e magro" },
    eng2: { label: "INGLATERRA 2", skin: "clara", hair: "loiro", style: "curto", build: AD52 } })],
  ["#4 time inglês 1994", team(WHT94, { klins: { label: "KLINSMANN (29)", skin: "clara", hair: "loiro", style: "medio", build: AD52 },
    tm2: { label: "COMPANHEIRO", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["#3 Brasil 1994", team(BRA94, { bebeto: { label: "BEBETO (30)", skin: "media", hair: "preto", style: "curto", build: AD52 },
    br2: { label: "BRASIL 2", skin: "negra", hair: "preto", style: "raspado", number: " ", build: AD52 },
    br3: { label: "BRASIL 3", skin: "media", hair: "preto", style: "medio", number: " ", build: AD52 } })],
  ["#2 Itália 1982", team(ITA82, { tardelli: { label: "TARDELLI (27)", skin: "media", hair: "escuro", style: "medio", build: AD52, note: "cabelo escuro cheio" } })],
  ["#1 Camarões 1990", team(CMR90, { milla: { label: "ROGER MILLA (38)", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", number: "9", build: AD52 } })] ] };

// #76 · Futre exige a 10 (1996): só Futre é parecido; roupeiro, técnico e o companheiro são genéricos (sem nomes na tela).
CASTS_L1.p76_futre = { title: "FUTRE · A CAMISA 10 · 1996", groups: [
  ["time inglês 1996", team(WHU96, { futre: { label: "FUTRE (30)", skin: "clara", hair: "escuro", style: "medio", build: AD52, note: "cabelo escuro médio" },
    futre16: { kit: WHU96_16, label: "FUTRE COM A 16", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    futre10: { kit: WHU96_10, label: "FUTRE COM A 10", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    mate: { kit: WHU96_10, label: "COMPANHEIRO DA 10", skin: "clara", hair: "castanho", style: "curto", build: AD52 } })],
  ["comissão", { kitman: { kit: KITMAN, label: "ROUPEIRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 },
    boss: { kit: SUIT("#2a2f3a"), label: "TÉCNICO", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };

// #83 · origem da regra do recuo (1992): todos genéricos (nenhum jogador real).
CASTS_L1.p83_recuo = { title: "A REGRA DO RECUO · 1992", groups: [
  ["time de branco", team(WHT94, { def1: { label: "ZAGUEIRO 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    def2: { label: "ZAGUEIRO 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    gk: { kit: gk("#2f8a3a", "#1a5a24", " "), label: "GOLEIRO", skin: "clara", hair: "loiro", style: "medio", build: AD52 } })],
  ["time de vermelho", team(REDG, { att: { label: "ATACANTE", skin: "media", hair: "preto", style: "medio", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 } }] ] };

export const castL1Plain = (v) => Object.fromEntries(CASTS_L1[v].groups.flatMap(([, g]) => Object.entries(g).map(([k, t]) => [k, player(t.kit, t, { name: "", drawName: () => "" })])));

CASTS_L1.p4_milla = { title: "CAMARÕES × COLÔMBIA · NÁPOLES · 23/06/1990 · A DANÇA", groups: [
  ["Camarões 1990", team(CMR90, {
    milla: { label: "ROGER MILLA", skin: "negra", hair: "preto", style: "raspado", beard: "bigode", number: "9", note: "38 anos, entra do banco" },
    millaold: { label: "MILLA 1994", skin: "negra", hair: "grisalho", style: "raspado", beard: "bigode", number: "9", note: "42 anos" },
    omam: { label: "OMAM-BIYIK", skin: "negra", hair: "preto", style: "curto", number: "7" },
    c4: { label: "CAMARÕES 4", skin: "negra", hair: "preto", style: "afro", number: "4" },
    c20: { label: "CAMARÕES 20", skin: "negra", hair: "preto", style: "curto", number: "20" } })],
  ["Colômbia 1990", team(COL90, {
    higuita: { label: "GOLEIRO", kit: gk("#2a2a2e", "#141414"), skin: "media", hair: "preto", style: "longo", number: "1", note: "cabelo cacheado comprido" },
    col2: { label: "COLÔMBIA 2", skin: "media", hair: "preto", style: "medio", number: " " },
    col3: { label: "COLÔMBIA 3", skin: "negra", hair: "preto", style: "curto", number: " " } })] ] };

CASTS_L1.p5_glass = { title: "CARLISLE × PLYMOUTH · BRUNTON PARK · 08/05/1999 · O GOLEIRO", groups: [
  ["Carlisle 1999", team(CAR99, {
    glass: { label: "JIMMY GLASS", kit: gk("#c8202a", "#5a0d12", " "), skin: "clara", hair: "castanho", style: "curto", note: "goleiro emprestado, camisa vermelha" },
    dobie: { label: "CABECEIO", skin: "clara", hair: "castanho", style: "curto" },
    car4: { label: "CARLISLE 4", skin: "clara", hair: "preto", style: "raspado" },
    car6: { label: "CARLISLE 6", skin: "media", hair: "escuro", style: "medio" },
    boss: { label: "TÉCNICO", kit: SUIT("#1d3f94"), skin: "clara", hair: "escuro", style: "curto" } })],
  ["Plymouth 1999", team(PLY99, {
    plygk: { label: "GOLEIRO PLYMOUTH", kit: gk("#e8c21a", "#5a4a00", " "), skin: "clara", hair: "loiro", style: "curto" },
    ply2: { label: "PLYMOUTH 2", skin: "clara", hair: "castanho", style: "medio" },
    ply3: { label: "PLYMOUTH 3", skin: "negra", hair: "preto", style: "curto" },
    ply4: { label: "PLYMOUTH 4", skin: "clara", hair: "loiro", style: "raspado" } })] ] };

CASTS_L1.p7_maldini = { title: "WEMBLEY 1963 → OLD TRAFFORD 2003 · PAI E FILHO", groups: [
  ["Milan 1963 (branco)", team(MIL63W, { cesare: { label: "CESARE 1963", skin: "clara", hair: "escuro", style: "curto" } })],
  ["Casa (anos 70)", team(SHIRT_DAD, { pai: { label: "CESARE (PAI)", skin: "clara", hair: "escuro", style: "curto" } })],
  ["Milan listrado", team(MILHOME, { kid: { label: "PAOLO 8", skin: "clara", hair: "castanho", style: "curto" }, teen: { label: "PAOLO 16", skin: "clara", hair: "castanho", style: "medio" } })],
  ["Milan nº 3", team(MILHOME3, { adult: { label: "PAOLO", skin: "clara", hair: "castanho", style: "medio" } })],
  ["Milan 2003 (branco)", team(MIL03W, { paolo: { label: "PAOLO 2003", skin: "clara", hair: "castanho", style: "medio" } })] ] };
CASTS_L1.p8_messi = { title: "ROSARIO 1990s · A AVÓ CELIA", groups: [
  ["Grandoli", team(GRA92, { leo: { label: "LEO (5)", skin: "clara", hair: "castanho", style: "curto" }, leo10: { label: "LEO (10)", skin: "clara", hair: "castanho", style: "medio" },
    k1: { label: "COLEGA", skin: "media", hair: "preto", style: "curto" }, k2: { label: "COLEGA 2", skin: "clara", hair: "loiro", style: "curto" } })],
  ["Família", team(CARDIGAN, { celia: { label: "AVÓ CELIA", skin: "clara", hair: "grisalho", style: "coque" } })],
  ["Técnico", team(TRACK, { coach: { label: "TÉCNICO", skin: "clara", hair: "escuro", style: "curto", beard: "bigode" } })],
  ["Barcelona 2004-05", team(BAR0405, { messi: { label: "MESSI", skin: "clara", hair: "castanho", style: "medio" } })] ] };
CASTS_L1.p9_maracanazo = { title: "MARACANÃ · 16/07/1950", groups: [
  ["Brasil 1950", team(BRA50, { bra1: { label: "BRASIL", skin: "media", hair: "preto", style: "curto" }, bra2: { label: "BRASIL 2", skin: "negra", hair: "preto", style: "raspado" }, gkb: { kit: gk("#8a8a86", "#1d1d1f", " "), label: "GOLEIRO", skin: "negra", hair: "preto", style: "raspado" } })],
  ["Uruguai 1950", team(URU50, { ghiggia: { label: "GHIGGIA", skin: "clara", hair: "escuro", style: "curto", number: "7" }, uru: { label: "URUGUAI", skin: "clara", hair: "escuro", style: "curto" } })] ] };
CASTS_L1.p6_pele = { title: "BAURU 1950 → ESTOCOLMO 1958 · A PROMESSA", groups: [
  ["Bauru 1950", team(TEE_CREAM, {
    dico: { label: "O MENINO (9)", skin: "negra", hair: "preto", style: "raspado", note: "descalço" },
    dad: { label: "O PAI", kit: SHIRT_DAD, skin: "negra", hair: "preto", style: "raspado", beard: "bigode" },
    viz1: { label: "VIZINHO", kit: SHIRT_DAD, skin: "media", hair: "escuro", style: "curto" },
    viz2: { label: "VIZINHO 2", skin: "clara", hair: "grisalho", style: "curto" } })],
  ["Suécia 1958", team(BRA58, {
    p17: { label: "17 ANOS", skin: "negra", hair: "preto", style: "raspado", number: "10" },
    gk58: { label: "GOLEIRO", kit: gk("#2a2a2e", "#141414", " "), skin: "media", hair: "preto", style: "curto" },
    bra2: { label: "BRASIL", skin: "media", hair: "preto", style: "curto", number: " " } })],
  ["Suécia", team(SWE58, { swe: { label: "SUÉCIA", skin: "clara", hair: "loiro", style: "curto" } })] ] };
CASTS_L1.p10_neymar = { title: "BRASIL 2014 · A CAMISA SEM O JOGADOR", groups: [
  ["Brasil 2014", team(BRA14, { neymar: { kit: BRA14NEY, label: "NEYMAR (22)", skin: "media", hair: "preto", style: "espetado" },
    tsilva: { kit: BRA14C, label: "THIAGO SILVA", skin: "media", hair: "preto", style: "raspado" },
    dluiz: { label: "DAVID LUIZ", skin: "clara", hair: "castanho", style: "afro" },
    jcesar: { kit: gk("#3a8a3c", "#111", "12"), label: "JULIO CÉSAR", skin: "clara", hair: "preto", style: "raspado" },
    bra: { label: "BRASIL", skin: "negra", hair: "preto", style: "raspado" } })],
  ["Alemanha 2014", team(GER14A, { ger: { label: "ALEMANHA", skin: "clara", hair: "loiro", style: "curto" }, ger2: { label: "ALEMANHA 2", skin: "clara", hair: "castanho", style: "curto" } })],
  ["Casa", team(HOODIE, { neyhome: { label: "NEYMAR EM CASA", skin: "media", hair: "preto", style: "espetado" } })],
  ["Colômbia", team(REF74, { col: { label: "ADVERSÁRIO (silhueta)", skin: "media", hair: "preto", style: "curto" } })] ] };

// #81 · Higuita, o escorpião (Wembley, 06/09/1995). Camisa do goleiro genérica (não confirmada a cor real): laranja com detalhes pretos, sem escudo.
CASTS_L1.p81_higuita = { title: "INGLATERRA × COLÔMBIA · WEMBLEY · 06/09/1995 · O ESCORPIÃO", groups: [
  ["Colômbia 1995", team(COL90, { higuita: { label: "HIGUITA", kit: gk("#e8662a", "#1b1d22", "1"), skin: "morena", hair: "preto", style: "afro", beard: "bigode", build: AD52, note: "cabelo cacheado volumoso, bigode" },
    zag: { label: "ZAGUEIRO", skin: "negra", hair: "preto", style: "curto", build: AD52 } })],
  ["Inglaterra (genérico)", team(WHT94, { cruza: { label: "MEIA INGLÊS", skin: "clara", hair: "castanho", style: "curto", build: AD52, note: "o cruzamento; sem nome" },
    ata: { label: "ATACANTE", skin: "clara", hair: "loiro", style: "curto", build: AD52 } })] ] };

// #10 · Ronaldinho × o goleiro inglês, quartas da Copa 2002 (Shizuoka, 21/06/2002, Brasil 2–1). O Brasil jogou de AZUL (a 11 do Ronaldinho);
// Inglaterra de branco. Goleiro inglês: rabo de cavalo e bigode, uniforme de goleiro genérico (cor real não confirmada), sem nome nas costas.
CASTS_L1.p10_ronaldinho02 = { title: "BRASIL × INGLATERRA · SHIZUOKA · 21/06/2002 · A FALTA", groups: [
  ["Brasil 2002 (azul)", team(BRA02A, { ron: { ...RON, kit: BRA02A, number: "11" }, br2: { kit: BRA02A0, label: "BRASIL 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    br3: { kit: BRA02A0, label: "BRASIL 3", skin: "morena", hair: "preto", style: "curto", build: AD52 } })],
  ["Inglaterra 2002", team(ENG06, { gk: { kit: gk("#3b4150", "#c9cdd6", " "), label: "GOLEIRO INGLÊS", skin: "clara", hair: "escuro", style: "longo", beard: "bigode", build: AD52, note: "rabo de cavalo, bigode" },
    beck: { label: "BECKHAM", skin: "clara", hair: "loiro", style: "espetado", build: AD52, note: "capitão, cabelo moicano curto" },
    en2: { label: "INGLATERRA 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 }, en3: { label: "INGLATERRA 3", skin: "negra", hair: "preto", style: "raspado", build: AD52 } })],
  ["arbitragem", { ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }] ] };

// #65 · Jean-Marc Bosman (decisão de 15/12/1995). Sem escudo do Liège; agasalho genérico. Aparência aproximada (cabelo escuro médio, 25 anos em 1990).
CASTS_L1.p65_bosman = { title: "BOSMAN · 1990–1995 · A DECISÃO", groups: [
  ["Bosman", { bos: { kit: TRACK, label: "BOSMAN (25)", skin: "clara", hair: "escuro", style: "medio", build: AD52, note: "cabelo escuro médio; aparência aproximada" } }],
  ["jogadores genéricos", team(WHT94, { p1: { label: "JOGADOR 1", skin: "negra", hair: "preto", style: "curto", build: AD52 }, p2: { label: "JOGADOR 2", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    p3: { kit: REDG, label: "JOGADOR 3", skin: "media", hair: "castanho", style: "medio", build: AD52 } })] ] };

// #78 · Haaland: 5 coisas estranhas. Coque loiro alto, maxilar largo, olhos claros; sem escudo.
CASTS_L1.p78_haaland = { title: "HAALAND · 5 COISAS ESTRANHAS", groups: [
  ["Haaland", { haa: { kit: SKY9, label: "HAALAND (azul, 9)", skin: "clara", hair: "loiro", style: "coque", build: AD52, note: "coque loiro alto, maxilar largo" },
    haaN: { kit: NOR9, label: "HAALAND (Noruega, 9)", skin: "clara", hair: "loiro", style: "coque", build: AD52 },
    baby: { kit: TEE_YEL, label: "BEBÊ", skin: "clara", hair: "loiro", style: "curto", build: { head: 1.0 }, note: "bebê de gorro" } }] ] };

// #84 · Evra e o almoço na casa do Ronaldo (relato do Evra, 2018). Sem escudo; aparência estilizada.
CASTS_L1.p84_evra = { title: "O ALMOÇO NA CASA DO RONALDO · RELATO DO EVRA", groups: [
  ["dupla", { cr: { kit: RED7, label: "RONALDO (7)", skin: "media", hair: "escuro", style: "espetado", build: AD52, note: "topete, maxilar marcado" },
    ev: { kit: TEENAVY, label: "EVRA", skin: "negra", hair: "preto", style: "raspado", beard: "rala", build: AD52, note: "cabeça raspada, barba rala" } }] ] };

// #28 · corte Croácia 1998: o Šuker de perto na reserva AZUL (a das quartas contra a Alemanha, igual ao vídeo publicado) e um jogador genérico do Senegal 2002 (só na pergunta).
CASTS_L1.p28_cro = { title: "CROÁCIA 1998 · O PAÍS DE 7 ANOS", groups: [
  ["dupla", { suker: { kit: CRO98AZ, label: "ŠUKER (9)", skin: "clara", hair: "escuro", style: "medio", beard: "rala", build: AD52, note: "cabelo escuro, rosto fino, bigode leve" },
    sen: { kit: SEN02, label: "SENEGAL 2002", skin: "negra", hair: "preto", style: "raspado", build: AD52, note: "genérico, sem nome" } }] ] };

// #80 · ranking de viradas: os três rostos do gancho (Neymar 2017, Gerrard 2005, Origi 2019) e figurantes sem nome. Camisas lisas nas cores, sem escudo.
CASTS_L1.p80_viradas = { title: "RANKING · AS 5 MAIORES VIRADAS", groups: [
  ["heróis", { ney: { kit: BAR1617, number: "11", name: "NEYMAR JR", label: "NEYMAR (2017)", skin: "media", hair: "loiro", style: "espetado", build: AD52, note: "topo descolorido em 2017" },
    ger: { kit: LIV05C, label: "GERRARD (2005)", skin: "clara", hair: "castanho", style: "curto", build: AD52, note: "capitão, braçadeira" },
    ori: { kit: REDG, label: "ORIGI (2019)", skin: "negra", hair: "preto", style: "curto", beard: "rala", build: AD52 } }],
  ["figurantes", { mil: { kit: MILHOME, label: "MILAN (genérico)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: AD52 },
    lat: { kit: REDG, label: "LATERAL (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    gk: { kit: gk("#2a7a3a", "#1b1d22", "1"), label: "GOLEIRO (genérico)", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    zag: { kit: BAR0405, label: "ZAGUEIRO (genérico)", skin: "media", hair: "preto", style: "curto", build: AD52 },
    bar: { kit: BAR1617, number: " ", name: "", label: "BARCELONA (genérico, o gol do 6–1)", skin: "clara", hair: "escuro", style: "espetado", beard: "rala", build: AD52 } }] ] };

// #115 · o bisht: Messi 2022 (listras lisas com o 10) · o emir (túnica branca; o manto e a ghutra vêm desenhados por cima) ·
// apresentador e organizador genéricos de terno · advogado genérico de túnica. Ninguém além do Messi tem semelhança proposital.
CASTS_L1.p115_bisht = { title: "LUSAIL 2022 · O MANTO", groups: [
  ["cena", { messi: { kit: ARG22, label: "MESSI (10)", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52, note: "barba cheia, cabelo médio penteado para trás" },
    emir: { kit: THOBE, label: "EMIR (genérico)", skin: "media", hair: "preto", style: "curto", beard: "barba", build: AD52, note: "ghutra branca com agal preto desenhada por cima" },
    tv: { kit: SUIT("#1b3a6a"), label: "APRESENTADOR (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 },
    org: { kit: SUIT("#6a1a2a", "#2a2d34"), label: "ORGANIZADOR (genérico)", skin: "media", hair: "preto", style: "curto", beard: "barba", build: AD52 },
    adv: { kit: THOBE, label: "ADVOGADO (genérico)", skin: "media", hair: "preto", style: "curto", beard: "rala", build: AD52, note: "kumma (gorro bordado) por cima" } }] ] };

// #21 · Messi largou a seleção (2016) e voltou (2022): o Messi de 2016 (cabelo curto escuro, barba cheia) e o de 2022 (igual ao #115),
// os dois de listras lisas com o 10; goleiros genéricos (2016 de cinza, 2022 de azul), sem escudo nem semelhança proposital.
CASTS_L1.p21_quit = { title: "MESSI 2016 → 2022 · A VOLTA", groups: [
  ["cena", { m16: { kit: ARG22, label: "MESSI 2016", skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: AD52, note: "barba cheia escura, cabelo curto" },
    m22: { kit: ARG22, label: "MESSI 2022", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52, note: "igual ao #115" },
    gk16: { kit: gk("#5a5f6a", "#1b1d22", "1"), label: "GOLEIRO 2016 (genérico)", skin: "media", hair: "preto", style: "curto", beard: "rala", build: AD52 },
    gk22: { kit: gk("#2a5ad0", "#0b1f4a", "1"), label: "GOLEIRO 2022 (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };

// #85 · o goleiro do Messi e a lei: E. Martínez de goleiro verde liso (barba, cabelo curto), o Messi de 2022 (igual ao #115) e um batedor genérico de azul-marinho (sem país escrito nem escudo).
CASTS_L1.p85_martinez = { title: "LUSAIL 2022 · OS PÊNALTIS", groups: [
  ["cena", { emi: { kit: gk("#2f9a4a", "#123a1e", "23"), label: "E. MARTÍNEZ (23)", skin: "clara", hair: "escuro", style: "curto", beard: "barba", build: AD52, note: "barba, cabelo curto escuro" },
    m22: { kit: ARG22, label: "MESSI 2022", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52 },
    fra: { kit: TEENAVY, label: "BATEDOR (genérico)", skin: "negra", hair: "preto", style: "raspado", build: AD52 } }] ] };

// #82 · Messi: 5 segredos — o Messi de hoje (igual ao #115), o menino de 13 (camiseta creme lisa), o de 11 (mesma camiseta), o de 17 (Barça 2004-05, 30)
// com o Ronaldinho (10) do #74, um goleiro genérico e um diretor genérico de terno (sem semelhança proposital).
CASTS_L1.p82_messi5 = { title: "MESSI · 5 SEGREDOS", groups: [
  ["hoje", { m22: { kit: ARG22, label: "MESSI", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52 } }],
  ["menino", { kid: { kit: TEE_CREAM, label: "LEO (11–13)", skin: "clara", hair: "castanho", style: "medio", note: "criança, magro" },
    dir: { kit: SUIT("#2a3a6a"), label: "DIRETOR (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }],
  ["Barcelona 2004-05", team(BAR0405, { ronB: { ...RON, number: "10" }, messi30: { label: "MESSI (17)", skin: "clara", hair: "castanho", style: "medio", number: "30", build: AD52 } })],
  ["adversário", { gkA: { kit: gk("#2b2f38", "#f2c400", " "), label: "GOLEIRO", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }] ] };

// #50 · Ronaldo sem tatuagens: camisa branca lisa com o 7 (sem escudo), antebraços limpos.
CASTS_L1.p50_tattoo = { title: "RONALDO · SEM TATUAGEM", groups: [
  ["cena", team(RMA1617, { cr7: { label: "RONALDO 7", skin: "media", hair: "castanho", style: "espetado", number: "7", build: AD52, note: "adulto, topete, maxilar marcado, antebraços sem tatuagem" } })] ] };
// #62 · Mbappé e os braços cruzados: azul-marinho liso com o 10 (sem escudo); o irmão mais novo (criança) e crianças genéricas copiando o gesto.
CASTS_L1.p62_mbappe = { title: "MBAPPÉ · O GESTO DO IRMÃO", groups: [
  ["cena", { mbappe: { kit: FRA16, number: "10", label: "MBAPPÉ 10", skin: "negra", hair: "preto", style: "raspado", build: AD52, note: "cabeça raspada, sorriso largo" },
    mbappeT: { kit: TEENAVY, label: "KYLIAN (casa)", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    ethan: { kit: TEE_CREAM, label: "ETHAN (criança)", skin: "negra", hair: "preto", style: "curto" },
    k1: { kit: TEE_YEL, label: "CRIANÇA 1", skin: "clara", hair: "castanho", style: "medio" },
    k2: { kit: TEENAVY, label: "CRIANÇA 2", skin: "media", hair: "preto", style: "curto" },
    k3: { kit: TEE_CREAM, label: "CRIANÇA 3", skin: "negra", hair: "preto", style: "curto" } }] ] };
// #53 · Ronaldo e a final de 1998: Brasil amarelo liso com o 9 (sem escudo), França azul genérica, médico de jaleco verde, companheiros de camiseta.
CASTS_L1.p53_r98 = { title: "RONALDO · FINAL DE 1998", groups: [
  ["cena", { r9: { kit: BRA94, number: "9", label: "RONALDO 9", skin: "media", hair: "preto", style: "raspado", build: AD52, note: "cabeça raspada, 21 anos" },
    r9T: { kit: TEE_CREAM, label: "RONALDO (hotel)", skin: "media", hair: "preto", style: "raspado", build: AD52 },
    tm1: { kit: BRA94, number: "5", label: "COMPANHEIRO 1 (genérico)", skin: "negra", hair: "preto", style: "curto", build: AD52 },
    tm2: { kit: BRA94, number: "6", label: "COMPANHEIRO 2 (genérico)", skin: "clara", hair: "castanho", style: "medio", build: AD52 },
    fra: { kit: FRA02, number: "10", label: "FRANÇA (genérico)", skin: "clara", hair: "castanho", style: "raspado", build: AD52 },
    doc: { kit: MEDIC, label: "MÉDICO (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };
// #70 · Ronaldinho aplaudido no Bernabéu (19/11/2005): Barça listrado azul-grená liso com o 10 (sem escudo), Real Madrid branco genérico, torcedores de branco.
CASTS_L1.p70_r10b = { title: "RONALDINHO · OVAÇÃO NO BERNABÉU", groups: [
  ["cena", { ron: { ...RON, kit: BAR0405, number: "10" }, bar: { kit: BAR0405, number: "9", label: "BARÇA 9 (genérico)", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    rma: { kit: RMA0809, number: "4", label: "REAL (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    fan1: { kit: RMA0809, number: " ", label: "TORCEDOR 1", skin: "clara", hair: "grisalho", style: "curto", build: AD52 },
    fan2: { kit: RMA0809, number: " ", label: "TORCEDORA 2", skin: "media", hair: "castanho", style: "longo", build: AD52 } }] ] };
// #51 · título no último minuto (sem nomes no vídeo): time de vermelho liso comemorando cedo, time de azul-celeste liso virando, sem escudos.
CASTS_L1.p51_cedo = { title: "O TÍTULO COMEMORADO CEDO", groups: [
  ["vermelho", { red1: { kit: RED7, number: "7", label: "VERMELHO 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 }, red2: { kit: RED7, number: "5", label: "VERMELHO 2", skin: "negra", hair: "preto", style: "raspado", build: AD52 }, red3: { kit: RED7, number: "3", label: "VERMELHO 3", skin: "media", hair: "preto", style: "medio", build: AD52 } }],
  ["celeste", { sky: { kit: SKY9, number: "16", label: "ATACANTE (genérico)", skin: "media", hair: "preto", style: "curto", build: AD52 }, sky2: { kit: SKY9, number: "4", label: "CELESTE 2", skin: "clara", hair: "loiro", style: "curto", build: AD52 } }] ] };
// #31 · o pênalti passado: goleiros genéricos (2016 de verde-limão escuro, 1982 de cinza), sem nomes nem escudos.
CASTS_L1.p31_cruyff = { title: "O PÊNALTI PASSADO", groups: [
  ["goleiros", { gk16: { kit: gk("#2b6a3a", "#f2c400", "1"), label: "GOLEIRO 2016 (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    gk82: { kit: gk("#5a5f6a", "#1a1a1a", "1"), label: "GOLEIRO 1982 (genérico)", skin: "clara", hair: "loiro", style: "medio", build: AD52 } }] ] };
// #37 · Messi quase da Espanha (2004): o garoto da base (17 anos, cabelo comprido, magro) de treino azul-grená sem número, depois na seleção Sub-20 (listras, sem número nem escudo);
// técnicos da base espanhola genéricos de agasalho; funcionário genérico da federação argentina de camisa.
CASTS_L1.p37_mespa = { title: "MESSI · A ESPANHA QUERIA", groups: [
  ["2004", { kid: { kit: BAR0405, number: " ", label: "MESSI (17)", skin: "clara", hair: "castanho", style: "medio", build: { head: 1.04 }, note: "magro, cabelo comprido" },
    kidA: { kit: ARG22, number: " ", label: "MESSI (Sub-20)", skin: "clara", hair: "castanho", style: "medio", build: { head: 1.04 } },
    co1: { kit: TRACK, label: "TÉCNICO 1 (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 }, co2: { kit: TRACK, label: "TÉCNICO 2 (genérico)", skin: "media", hair: "escuro", style: "calvo", build: AD52 },
    afa: { kit: SHIRT_DAD, label: "FUNCIONÁRIO (genérico)", skin: "media", hair: "escuro", style: "curto", build: AD52 } }] ] };
// #29 · por que o gol tem rede (1889–1891): dois times de época genéricos (branco e azul-escuro, sem escudo), árbitro de preto, o engenheiro de terno.
CASTS_L1.p29_redes = { title: "AS REDES DO GOL", groups: [
  ["1889", { atk: { kit: FRA31, number: " ", label: "ATACANTE (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52, note: "bigode de época" },
    def: { kit: ENG31, number: " ", label: "ZAGUEIRO (genérico)", skin: "clara", hair: "loiro", style: "medio", build: AD52 },
    ref: { kit: REF66, label: "ÁRBITRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 },
    eng: { kit: SUIT("#3a2d24", "#4a3a2e"), label: "ENGENHEIRO (genérico)", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }] ] };
// #108 · Ronaldo e o nome de Reagan (5 fatos): adulto de camisa vermelha lisa com o 7 (sem escudo); menino da Madeira (~9) de camiseta lisa; adolescente (15) de camiseta azul-marinho lisa;
// Messi menino de camiseta creme; pais genéricos (pai de camisa, mãe de cardigã); médico genérico. Sem escudos nem marcas.
CASTS_L1.p108_reagan = { title: "RONALDO · NOME DE PRESIDENTE", groups: [
  ["Ronaldo", { cr: { kit: RED7, label: "RONALDO (adulto, 7)", skin: "media", hair: "escuro", style: "espetado", build: AD52, note: "topete, maxilar marcado, sobrancelhas marcadas" },
    kid: { kit: TEE_CREAM, label: "RONALDO (9, Madeira)", skin: "media", hair: "escuro", style: "curto", note: "criança magra" },
    teen: { kit: TEENAVY, label: "RONALDO (15)", skin: "media", hair: "escuro", style: "espetado", build: { head: 0.9, arm: 1.12, sx: 1.0, sy: 1.12, adult: 1 }, note: "15 anos, magro" } }],
  ["outros", { mate1: { kit: TEE_YEL, label: "COLEGA 1 (genérico)", skin: "clara", hair: "castanho", style: "curto" }, mate2: { kit: TEENAVY, label: "COLEGA 2 (genérico)", skin: "media", hair: "preto", style: "raspado" },
    messi: { kit: TEE_CREAM, label: "MESSI (menino)", skin: "clara", hair: "castanho", style: "medio", note: "criança pequena" },
    dad: { kit: SHIRT_DAD, label: "PAI (genérico)", skin: "media", hair: "escuro", style: "curto", beard: "rala", build: AD52 },
    mom: { kit: CARDIGAN, label: "MÃE (genérica)", skin: "media", hair: "escuro", style: "longo", build: AD52 },
    doc: { kit: MEDIC, label: "MÉDICO (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };
// #89 · hat-trick: Haaland adulto de celeste liso com o 9 (sem escudo); Ronaldo adulto de vermelho liso com o 7; jogador de críquete vitoriano genérico (branco, costeletas e bigode); plateia de época.
CASTS_L1.p89_hattrick = { title: "HAT-TRICK · O CHAPÉU", groups: [
  ["hoje", { haa: { kit: SKY9, label: "HAALAND (9)", skin: "clara", hair: "loiro", style: "coque", build: AD52, note: "coque loiro alto, maxilar largo" },
    cr: { kit: RED7, label: "RONALDO (7)", skin: "media", hair: "escuro", style: "espetado", build: AD52 } }],
  ["1858", { steph: { kit: TEE_CREAM, label: "ARREMESSADOR 1858 (genérico)", skin: "clara", hair: "escuro", style: "medio", beard: "barba", build: AD52, note: "costeletas e bigode de época" },
    bat: { kit: TEE_CREAM, label: "REBATEDOR (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    gent: { kit: SUIT("#3a2d24", "#4a3a2e"), label: "CAVALHEIRO (genérico)", skin: "clara", hair: "grisalho", style: "curto", beard: "rala", build: AD52 } }] ] };
// #95 · Messi e o hormônio: menino (Rosário, camiseta creme), adulto de azul-celeste/branco liso com o 10 (sem escudo), pais e médico genéricos, colegas altos; Ronaldo adolescente não entra (o duelo virou "born or built").
CASTS_L1.p95_hormonio = { title: "MESSI · A AGULHA", groups: [
  ["Messi", { kid: { kit: TEE_CREAM, label: "MESSI (menino)", skin: "clara", hair: "castanho", style: "medio", note: "o menor do time" },
    m22: { kit: ARG22, label: "MESSI (adulto)", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52 } }],
  ["outros", { tall1: { kit: TEE_YEL, label: "COLEGA ALTO 1", skin: "media", hair: "preto", style: "curto", build: { head: 0.95, sy: 1.18, adult: 0 } },
    tall2: { kit: TEENAVY, label: "COLEGA ALTO 2", skin: "clara", hair: "castanho", style: "raspado", build: { head: 0.95, sy: 1.18, adult: 0 } },
    dad: { kit: SHIRT_DAD, label: "PAI (genérico)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: AD52 },
    mom: { kit: CARDIGAN, label: "MÃE (genérica)", skin: "clara", hair: "escuro", style: "longo", build: AD52 },
    doc: { kit: MEDIC, label: "MÉDICO (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };
// #96 · Barbados × Granada 1994: Barbados de azul liso, Granada de vermelho liso (sem escudos); zagueiro de Barbados (Sealey, cartoon genérico); Zidane de azul liso com o 10.
CASTS_L1.p96_barbados = { title: "BARBADOS × GRANADA 1994", groups: [
  ["Barbados", { seal: { kit: FRA02, number: "4", label: "ZAGUEIRO DE BARBADOS (cartoon)", skin: "negra", hair: "preto", style: "raspado", beard: "rala", build: AD52 },
    gk: { kit: gk("#f2c40c", "#1a1a1a"), label: "GOLEIRO DE BARBADOS", skin: "negra", hair: "preto", style: "curto", build: AD52 },
    b2: { kit: FRA02, number: "8", label: "BARBADOS 8", skin: "negra", hair: "preto", style: "curto", build: AD52 } }],
  ["Granada", { g1: { kit: RED7, number: "9", label: "GRANADA 9", skin: "negra", hair: "preto", style: "curto", build: AD52 },
    g2: { kit: RED7, number: "11", label: "GRANADA 11", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    coach: { kit: SUIT("#2a2d34", "#3a3d44"), label: "TÉCNICO DE GRANADA (genérico)", skin: "negra", hair: "grisalho", style: "curto", build: AD52 } }],
  ["Euro 2000", { zid: { kit: FRA02, number: "10", label: "ZIDANE", skin: "media", hair: "escuro", style: "careca", build: AD52 } }] ] };
// #90 · ranking gols de goleiro: Beckham jovem de vermelho liso sem número (franja loira); goleiros genéricos com camisas lisas de cores diferentes (não retratos); Howard careca com barba.
CASTS_L1.p90_goleiros = { title: "GOLS DE GOLEIRO · RANKING", groups: [
  ["Beckham", { beck: { kit: RED7, number: " ", label: "BECKHAM (jovem)", skin: "clara", hair: "loiro", style: "medio", build: AD52, note: "franja loira" } }],
  ["goleiros", { gkHook: { kit: gk("#b8f135", "#14161c"), label: "GOLEIRO (gancho, genérico)", skin: "media", hair: "escuro", style: "curto", build: AD52 },
    lon: { kit: gk("#2b6a3a", "#14161c"), label: "LONERGAN (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    rob: { kit: gk("#f2c40c", "#14161c"), label: "ROBINSON (genérico)", skin: "clara", hair: "castanho", style: "raspado", build: AD52 },
    how: { kit: gk("#5a5f6a", "#14161c"), label: "HOWARD (genérico)", skin: "clara", hair: "escuro", style: "calvo", beard: "barba", build: AD52 },
    beg: { kit: gk("#14161c", "#14161c"), label: "BEGOVIĆ (genérico)", skin: "clara", hair: "escuro", style: "curto", build: AD52 },
    king: { kit: gk("#e85a1a", "#14161c"), label: "KING (genérico)", skin: "clara", hair: "castanho", style: "curto", beard: "rala", build: AD52 },
    rival: { kit: gk("#2a5ad8", "#14161c"), label: "GOLEIRO RIVAL (genérico)", skin: "media", hair: "preto", style: "curto", build: AD52 } }] ] };
// #116 · Zlatan × Wenger: Zlatan jovem (19) de celeste liso; Wenger de sobretudo comprido, grisalho; Zlatan em branco liso (Ajax, sem escudo); Messi em silhueta.
CASTS_L1.p116_zlatan = { title: "ZLATAN × WENGER", groups: [
  ["Zlatan", { zl: { kit: SKY9, number: " ", label: "ZLATAN (19)", skin: "clara", hair: "escuro", style: "curto", build: AD52, note: "nariz marcante, maxilar longo" },
    zlA: { kit: WHT94, number: " ", label: "ZLATAN (Ajax, branco liso)", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }],
  ["Arsenal", { wen: { kit: SUIT("#2a2420", "#3a3430"), label: "WENGER", skin: "clara", hair: "grisalho", style: "curto", build: { ...AD52, sy: 1.08 }, note: "alto, magro, sobretudo comprido" } }],
  ["outros", { messi: { kit: ARG22, label: "MESSI (silhueta)", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52 } }] ] };
// #117 · Kaká pede ao Milan para não receber: Kaká adulto de listras rubro-negras lisas (sem escudo, sem número), dirigente genérico de terno, torcedores genéricos, silhueta de camisa 7.
CASTS_L1.p117_kaka = { title: "KAKÁ · NO SALARY", groups: [
  ["Kaká", { ka: { kit: MILHOME, label: "KAKÁ (Milan, 2013)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: AD52, note: "rosto fino, barba rala, sorriso contido" },
    kaT: { kit: SHIRT_DAD, label: "KAKÁ (à paisana)", skin: "clara", hair: "escuro", style: "curto", beard: "rala", build: AD52 } }],
  ["Milan", { dir: { kit: SUIT("#7a1c2b", "#2a2c32"), label: "DIRIGENTE (genérico)", skin: "clara", hair: "grisalho", style: "calvo", build: AD52, note: "terno escuro, gravata vermelha" },
    fan1: { kit: MILHOME, label: "TORCEDOR 1", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    fan2: { kit: TEE_CREAM, label: "TORCEDORA 2", skin: "media", hair: "escuro", style: "longo", build: AD52 } }],
  ["outros", { cr: { kit: RED7, label: "CRISTIANO (silhueta 7)", skin: "media", hair: "escuro", style: "espetado", build: AD52 } }] ] };
// #113 · quiz México 1986: só silhuetas chapadas (jogador azul-celeste sem rosto/nome/número; marcadores e goleiro em sombra cinza).
CASTS_L1.p113_quiz = { title: "QUIZ · MEXICO 1986", groups: [
  ["silhuetas", { hero: { kit: TEE_CREAM, label: "JOGADOR (silhueta)", skin: "media", hair: "escuro", style: "afro", build: { head: 0.9, arm: 1.1, sx: 1.12, sy: 1.08, adult: 1 } },
    d1: { kit: TEE_CREAM, label: "MARCADOR (sombra)", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    d2: { kit: TEE_CREAM, label: "MARCADOR 2 (sombra)", skin: "clara", hair: "castanho", style: "medio", build: AD52 },
    gk: { kit: TEE_CREAM, label: "GOLEIRO (sombra)", skin: "clara", hair: "escuro", style: "curto", build: { ...AD52, sy: 1.3 } } }] ] };
// #22 · trégua de Natal 1914: soldado britânico (gorro de lã, bigode) e alemão (capacete com ponta desenhado na cena), oficial alemão, Bale e Rooney de terno (2014).
CASTS_L1.p22_natal = { title: "CHRISTMAS TRUCE 1914", groups: [
  ["1914", { brit: { kit: KHAKI14, label: "SOLDADO BRITÂNICO", skin: "clara", hair: "castanho", style: "curto", beard: "bigode", build: AD52, note: "bochechas vermelhas de frio" },
    brit2: { kit: KHAKI14, label: "SOLDADO BRITÂNICO 2", skin: "clara", hair: "ruivo", style: "curto", build: AD52 },
    ger: { kit: FGREY14, label: "SOLDADO ALEMÃO", skin: "clara", hair: "loiro", style: "curto", beard: "bigode", build: AD52 },
    ger2: { kit: FGREY14, label: "SOLDADO ALEMÃO 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    off: { kit: FGREY14, label: "OFICIAL ALEMÃO", skin: "clara", hair: "grisalho", style: "calvo", beard: "bigode", build: AD52 } }],
  ["2014", { bale: { kit: SUIT("#1c1d22", "#22252c"), label: "BALE (terno)", skin: "clara", hair: "castanho", style: "coque", beard: "barba", build: AD52, note: "coque, barba cheia" },
    rooney: { kit: SUIT("#1c1d22", "#22252c"), label: "ROONEY (terno)", skin: "clara", hair: "castanho", style: "raspado", build: AD52, note: "rosto largo, cabelo bem curto" } }] ] };
// #118 · snood: Tevez (City 2010, celeste liso), Nasri e Balotelli genéricos de celeste liso, dirigentes de terno, mão rival.
CASTS_L1.p118_snood = { title: "SNOOD BANNED", groups: [
  ["City 2010", { tev: { kit: SKY10, label: "TEVEZ", skin: "media", hair: "escuro", style: "curto", build: AD52, note: "rosto largo, olhar desafiador" },
    nas: { kit: SKY10, label: "NASRI", skin: "media", hair: "preto", style: "raspado", build: AD52 },
    bal: { kit: SKY10, label: "BALOTELLI", skin: "negra", hair: "preto", style: "raspado", build: AD52, note: "moicano curto" } }],
  ["outros", { suit1: { kit: SUIT("#2a2d34", "#2f333b"), label: "DIRIGENTE 1", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 },
    suit2: { kit: SUIT("#7a1c2b", "#2a2c32"), label: "DIRIGENTE 2", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    riv: { kit: KHAKI14, label: "RIVAL (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };
// #72 · Dinamarca Euro 92: Schmeichel (goleiro, camisa lisa verde), jogadores dinamarqueses de vermelho liso, Van Basten de laranja liso, Laudrup à paisana, Buffon (goleiro, cinza liso).
CASTS_L1.p72_dk92 = { title: "DENMARK · EURO 92", groups: [
  ["Dinamarca", { sch: { kit: gk("#2ab07a", "#0e4a30", " "), label: "SCHMEICHEL", skin: "clara", hair: "loiro", style: "curto", build: { ...AD52, sx: 1.24, sy: 1.26 }, note: "queixo largo, enorme" },
    jen: { kit: DEN92, label: "JOHN JENSEN", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    vil: { kit: DEN92, label: "KIM VILFORT", skin: "clara", hair: "loiro", style: "medio", build: AD52 },
    dk3: { kit: DEN92, label: "DINAMARCA 3", skin: "clara", hair: "loiro", style: "curto", beard: "bigode", build: AD52 },
    lau: { kit: SHIRT_DAD, label: "M. LAUDRUP (casa)", skin: "clara", hair: "escuro", style: "medio", build: AD52 } }],
  ["rivais", { vb: { kit: NED92, label: "VAN BASTEN", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    ger: { kit: GER92, label: "ALEMANHA", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    fra: { kit: FRA92, label: "FRANÇA", skin: "media", hair: "escuro", style: "curto", build: AD52 },
    buf: { kit: gk("#5a5f6a", "#2a2d34", " "), label: "BUFFON", skin: "clara", hair: "castanho", style: "longo", build: AD52 } }] ] };
// #123 · Lehmann e o papel na meia (Copa 2006): Lehmann goleiro (cinza-escuro liso), Ayala e Cambiasso de Argentina lisa (sem nome/número), técnico de goleiros genérico.
CASTS_L1.p123_lehmann = { title: "LEHMANN · THE PAPER", groups: [
  ["Alemanha", { leh: { kit: gk("#3a3d44", "#14161c", " "), label: "LEHMANN", skin: "clara", hair: "loiro", style: "curto", build: { ...AD52, sy: 1.28 }, note: "alto, loiro penteado para trás, queixo marcado" },
    gkc: { kit: TRACK, label: "TREINADOR DE GOLEIROS (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }],
  ["Argentina", { aya: { kit: ARG21, name: "", number: " ", label: "AYALA", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    cam: { kit: ARG21, name: "", number: " ", label: "CAMBIASSO", skin: "clara", hair: "escuro", style: "careca", build: AD52, note: "cabeça raspada" } }] ] };
// #60 · estreia do Messi (2005): Messi 18 anos de Argentina lisa (sem nome/número), zagueiro húngaro de branco liso, árbitro.
CASTS_L1.p60_messi05 = { title: "MESSI · DEBUT 2005", groups: [
  ["Argentina", { me: { kit: ARG21, name: "", number: " ", label: "MESSI (18)", skin: "clara", hair: "castanho", style: "medio", build: { head: 0.95, arm: 1.12, sx: 1.06, sy: 1.08, adult: 1 }, note: "cabelo comprido, magro, rosto de menino" } }],
  ["Hungria", { hun: { kit: DEN92, label: "VANCZÁK (zagueiro, Hungria de vermelho liso)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }],
  ["árbitro", { ref: { kit: REF, label: "ÁRBITRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 } }] ] };
// #57 · Beckham × Wimbledon 1996: Beckham 21 anos (vermelho liso, sem nome/número), Sullivan goleiro, Charlie Miller (ruivo, azul liso), Ronaldo (7) no duelo.
CASTS_L1.p57_beckham = { title: "BECKHAM · CHARLIE'S BOOTS", groups: [
  ["United", { bk: { kit: MUN9899, name: "", number: " ", label: "BECKHAM (21)", skin: "clara", hair: "loiro", style: "medio", build: AD52, note: "franja loira caída" } }],
  ["Wimbledon", { sul: { kit: gk("#2a7a3a", "#0e3a1a", " "), label: "NEIL SULLIVAN", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }],
  ["outros", { cm: { kit: FRA92, label: "CHARLIE MILLER (Rangers, azul liso)", skin: "clara", hair: "ruivo", style: "curto", build: AD52 },
    cr: { kit: RED7, label: "RONALDO (7)", skin: "media", hair: "escuro", style: "espetado", build: AD52 } }] ] };
// #88 · Pelé × Mazurkiewicz (México 1970): Pelé de amarelo liso (sem número), Tostão, Mazurkiewicz de preto, uruguaio de celeste, Maradona (duelo) de Argentina lisa.
CASTS_L1.p88_pele70 = { title: "PELÉ · THE GOAL THAT WASN'T", groups: [
  ["Brasil", { pele: { kit: BRA21, name: "", number: " ", label: "PELÉ (1970)", skin: "negra", hair: "preto", style: "curto", build: AD52, note: "testa larga, sorriso aberto" },
    tos: { kit: BRA21, name: "", number: " ", label: "TOSTÃO", skin: "media", hair: "escuro", style: "medio", build: AD52 } }],
  ["Uruguai", { maz: { kit: gk("#14161c", "#3a3d44", " "), label: "MAZURKIEWICZ", skin: "clara", hair: "escuro", style: "medio", build: AD52 },
    uru: { kit: URU50, name: "", number: " ", label: "URUGUAIO", skin: "clara", hair: "escuro", style: "curto", build: AD52 } }],
  ["duelo", { dm: { kit: ARG21, name: "", number: " ", label: "MARADONA", skin: "media", hair: "escuro", style: "afro", build: { head: 0.9, arm: 1.1, sx: 1.12, sy: 1.05, adult: 1 } } }] ] };
// #140 · Balotelli 2011: Balotelli (celeste liso), jogador do United (vermelho liso), bombeiro genérico.
CASTS_L1.p140_balo = { title: "BALOTELLI · WHY ALWAYS ME", groups: [
  ["City", { bal: { kit: SKY10, label: "BALOTELLI", skin: "negra", hair: "preto", style: "raspado", build: AD52, note: "moicano curto, rosto impassível" } }],
  ["United", { mu: { kit: MUN9899, name: "", number: " ", label: "UNITED (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    mug: { kit: gk("#2a2d34", "#14161c", " "), label: "GOLEIRO UNITED (genérico)", skin: "clara", hair: "loiro", style: "curto", build: AD52 } }],
  ["outros", { fire: { kit: TEE_YEL, label: "BOMBEIRO (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };
// #111 · Ronaldo Fenômeno, joelho (2000) → final de 2002: R9 de Inter lisa (listras), R9 2002 de amarelo liso (corte "Cascão"), zagueiro da Lazio celeste, alemão de branco, silhueta camisa 7.
CASTS_L1.p111_r9 = { title: "R9 · THE KNEE", groups: [
  ["R9", { r9: { kit: INT00, label: "RONALDO (Inter, 2000)", skin: "media", hair: "preto", style: "careca", build: AD52, note: "cabeça raspada, dentes da frente marcados" },
    r9b: { kit: BRA02, label: "RONALDO (Brasil, 2002)", skin: "media", hair: "preto", style: "careca", build: AD52, note: "tufo na frente (Cascão) desenhado na cena" },
    r9y: { kit: BRA02, label: "RONALDO (Paris 1998)", skin: "media", hair: "preto", style: "careca", build: AD52 } }],
  ["outros", { laz: { kit: LAZ00, label: "LAZIO (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 },
    ger: { kit: GER92, label: "ALEMANHA (genérico)", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    gkg: { kit: gk("#5a5f2a", "#2a2d14", " "), label: "GOLEIRO ALEMÃO (genérico)", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    cr: { kit: RED7, label: "CRISTIANO (silhueta 7)", skin: "media", hair: "escuro", style: "espetado", build: AD52 },
    med: { kit: MEDIC, label: "MÉDICO (genérico)", skin: "clara", hair: "grisalho", style: "curto", build: AD52 } }] ] };
// #144 · 5 regras: Messi adulto (Argentina lisa, sem nome/número), árbitro, bandeirinha, zagueiro/goleiro/atacante genéricos.
CASTS_L1.p144_rules = { title: "5 RULES", groups: [
  ["Messi", { me: { kit: ARG21, name: "", number: " ", label: "MESSI", skin: "clara", hair: "castanho", style: "medio", beard: "barba", build: AD52 } }],
  ["jogo", { ref: { kit: REF, label: "ÁRBITRO", skin: "clara", hair: "grisalho", style: "calvo", build: AD52 },
    lin: { kit: REF, label: "BANDEIRINHA", skin: "media", hair: "escuro", style: "curto", build: AD52 },
    def: { kit: DEN92, label: "ZAGUEIRO (genérico)", skin: "clara", hair: "loiro", style: "curto", build: AD52 },
    att: { kit: SKY10, label: "ATACANTE (genérico)", skin: "negra", hair: "preto", style: "raspado", build: AD52 },
    gk: { kit: gk("#2ab07a", "#0e4a30", " "), label: "GOLEIRO (genérico)", skin: "clara", hair: "castanho", style: "curto", build: AD52 } }] ] };
