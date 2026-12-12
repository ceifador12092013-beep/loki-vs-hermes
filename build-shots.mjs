// Builds all shot scenes for Loki vs Hermes (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// HERMES VENCE — see README.md for the mythological reasoning and sources.
import { writeFileSync } from "node:fs";
import { arenaSVG, DAGGER, CADUCEUS, GREENFLAME, GREENSPHERE, SERPENT, ZZZ, FLAME, BOLT_WHITE, DUST, bigText, meter, vsCardBG, vsCardFG, hermesCard, locationCard, VS_PROP, BANNER_PROP } from "./art.mjs";

const W = 1080, H = 1920, FPS = 30;
const GROUND = 1640;
const LOKI = { id: "loki", character: "loki", x: 310, y: GROUND, scale: 1.35 };
const HERMES = { id: "hermes", character: "hermes", x: 770, y: GROUND, scale: 1.2, flip: true };
const CHARS = { loki: "loki.toon.json", hermes: "hermes.toon.json" };

function scene({ id, dur, actors, props = [], layers = [], script = [], camera = null, tracks = null }) {
  const s = {
    format: "toon-scene", version: 1, width: W, height: H, fps: FPS, duration: dur,
    background: "#241640", characters: CHARS, actors, props, layers, script,
  };
  if (camera) s.camera = camera;
  if (tracks) s.tracks = tracks;
  writeFileSync(`${id}.scene.json`, JSON.stringify(s, null, 2));
  return s;
}
const arena = (cracked = false) => ({ id: "arena", art: arenaSVG(cracked) });
const txt = (id, svg) => ({ id, art: svg });
const play = (at, actor, clip, extra = {}) => ({ at, actor, action: "play", clip, ...extra });
const fx = (at, type, extra = {}) => ({ at, action: "fx", type, ...extra });
const cam = (at, extra) => ({ at, action: "camera", ...extra });
const set = (at, actor, channel, value) => ({ at, actor, action: "set", channel, value });

// ---- Beat cards ----
// shot00a (5.0s): VS card ANIMADO, copiado dos frames de referência
// (ref-frames/anubis-cartao-vs-01.jpg e ciclope-cartao-vs-01.jpg, medidos em
// ref-frames/LAYOUT-CARTAO-VS.md). LOKI em cima, em VERDE; HERMES embaixo,
// em VERMELHO. Diagonal rasgada subindo da esquerda para a direita (~25°),
// sunburst nas duas metades, nome dourado enorme em cima (LOKI, topo esquerdo)
// e embaixo (HERMES, base direita), VS prateado gigante no centro cruzando a
// diagonal, faixa amarela com a dica, chamas nas laterais e relâmpago branco
// ao lado do VS. Sem rótulos de atacante/defensor: pílula de cima "BATALHA",
// pílula de baixo "HERMES VS LOKI" — é BATALHA.
// Animação em 4 batidas: 0.0-0.7 Loki desliza da esquerda; 0.7-1.4 Hermes
// desliza da direita; 1.4-2.0 VS entra com slam (escala 0.2→1.15→1.0,
// tremor + explosão); 2.0-2.5 faixa desliza + chamas acendem; 2.5-5.0
// VS pulsa e a câmera dá zoom, os dois em pose de poder.
scene({
  id: "shot00a", dur: 5.0,
  actors: [
    { id: "loki", character: "loki", x: 80, y: 1040, scale: 1.6 },
    { id: "hermes", character: "hermes", x: 980, y: 1980, scale: 1.4, flip: true },
  ],
  props: [
    { id: "vs", art: VS_PROP, x: 540, y: 900, scale: 0.2, z: 11 },
    { id: "banner", art: BANNER_PROP, x: 1200, y: 1185, scale: 1.0, z: 12 },
    { id: "flameL", art: FLAME, x: 130, y: 700, scale: 1.0, z: 13 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 13 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 13 },
  ],
  layers: [
    { id: "card-bg", art: vsCardBG(), z: -10 },
    { id: "card-fg", art: vsCardFG(), z: 10 },
  ],
  tracks: {
    "props.vs.scale": [[0, 0.2], [1.4, 0.2], [1.7, 1.15], [2.0, 1.0], [3.0, 1.0], [3.5, 1.08], [4.0, 1.0], [4.5, 1.08], [5.0, 1.0]],
    "props.vs.opacity": [[0, 0], [1.4, 0], [1.5, 1], [5.0, 1]],
    "props.banner.x": [[0, 1200], [2.0, 1200], [2.5, 540], [5.0, 540]],
    "props.banner.opacity": [[0, 0], [2.0, 0], [2.1, 1], [5.0, 1]],
    "props.flameL.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.flameR.opacity": [[0, 0], [2.0, 0], [2.2, 1], [5.0, 1]],
    "props.boltW.opacity": [[0, 0], [1.4, 0], [1.6, 1], [5.0, 1]],
  },
  script: [
    { at: 0, actor: "loki", action: "walkTo", x: 330, y: 1040, duration: 0.7, clip: "walk" },
    { at: 0.7, actor: "hermes", action: "walkTo", x: 700, y: 1980, duration: 0.7, clip: "walk" },
    play(0, "loki", "stance"), play(0, "hermes", "stance"),
    fx(1.4, "lightning", { x: 540, y: 900, duration: 0.6, scale: 1.6 }),
    fx(1.5, "burst", { x: 540, y: 900, duration: 0.6, scale: 1.8 }),
    { at: 1.4, action: "shake", duration: 0.4, amount: 14 },
    fx(2.0, "fire", { x: 130, y: 700, duration: 3.0, scale: 0.6 }),
    fx(2.0, "fire", { x: 950, y: 700, duration: 3.0, scale: 0.6 }),
    play(2.6, "loki", "power"), play(2.6, "hermes", "power"),
    cam(0, { zoom: 1.0, duration: 1.4 }),
    cam(1.4, { zoom: 1.12, duration: 0.5 }),
    cam(2.0, { zoom: 1.0, duration: 0.8 }),
    cam(2.8, { zoom: 1.06, duration: 2.2 }),
  ],
});
// shot00c: individual card for Hermes (like Medusa's), before the VS card.
scene({
  id: "shot00c", dur: 2.5,
  actors: [{ id: "hermes", character: "hermes", x: 260, y: 700, scale: 0.95 }],
  layers: [txt("card", hermesCard())],
  script: [play(0, "hermes", "stance")],
});
scene({ id: "shot00b", dur: 2.5, actors: [], layers: [arena(), txt("card", locationCard())] });

// ---- LUTA: regra de movimento (correção Daniel 2026-12-12) ----
// NINGUÉM luta de costas: walkTo vira o personagem na direção do movimento,
// então recuo/retorno via walkTo mostrava as costas ("ALGUÉM FAZ ISSO EM UMA
// LUTA REAL???"). Todo movimento de luta aqui é track "actors.<id>.x/y"
// (placement, sem flip): desliza ENCARANDO o oponente (Loki face right,
// Hermes face left = footwork), clips stance/power/punch/knocked/jump/rise e
// afterimage nos dashes — assinatura do Hermes, deus da velocidade. walkTo só
// restou nos cartões (entrada em cena). Segundos de impacto mantidos para
// legendas/SFX não dessincronizarem (única exceção: S09 knocked 3.2->2.0,
// sincronizado com a explosão; S02/S07 knocked 1.7->1.6, no frame do impacto).
const faceR = (at, actor = "loki") => ({ at, actor, action: "face", direction: "right" });
const faceL = (at, actor = "hermes") => ({ at, actor, action: "face", direction: "left" });
const afterimage = (at, actor, duration = 0.5) => ({ at, actor, action: "afterimage", duration, count: 5 });

// ---- S01 entrada (narration 4.01s) — deslizam para a arena ENCARANDO um ao
// outro, guarda (stance) e pose de poder em 3.0s. ----
scene({
  id: "shot01", dur: 5, actors: [{ ...LOKI, x: 210 }, { ...HERMES, x: 870 }],
  props: [
    { id: "flameL", art: GREENFLAME, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "dagger", art: DAGGER, x: 250, y: 1150, scale: 0.7, z: 5 },
    { id: "caduceus", art: CADUCEUS, x: 830, y: 1150, scale: 0.7, z: 5 },
  ],
  layers: [arena(), txt("names", bigText(["LOKI", "VS", "HERMES"], { y: 620, size: 120, gap: 150 })), txt("meter", meter("CAOS", 20))],
  tracks: {
    "actors.loki.x": [[0, 210], [1.2, 310, "easeOut"], [5, 310]],
    "actors.hermes.x": [[0, 870], [1.2, 770, "easeOut"], [5, 770]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "stance"), play(0, "hermes", "stance"),
    fx(0, "fire", { x: 130, y: 700, duration: 5, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 5, scale: 0.6 }),
    play(3.0, "loki", "power"), play(3.0, "hermes", "power"),
    cam(0, { zoom: 1.0, duration: 5 }), cam(3.0, { zoom: 1.05, duration: 2 }),
  ],
});

// ---- S02 VELOCIDADE: Loki arremessa a adaga (1.0s); Hermes SOME em dash com
// afterimage encarando (1.05-1.45s, 770->420), a adaga passa no vazio onde ele
// estava (chega a 770 em 1.6s) e o punch dele acerta Loki — impacto 1.6s,
// Loki knocked deslizando para trás DE FRENTE no mesmo frame. ----
scene({
  id: "shot02", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "dagger", art: DAGGER, x: 380, y: 1386, scale: 1.0, z: 5 }],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter("CAOS", 20))],
  tracks: {
    "actors.hermes.x": [[0, 770], [1.05, 770], [1.45, 420, "easeOut"], [5, 420]],
    "actors.loki.x": [[0, 310], [1.6, 310], [1.95, 248, "easeOut"], [5, 248]],
    "props.dagger.x": [[1.0, 380], [1.6, 770]],
    "props.dagger.y": [[1.0, 1386], [1.6, 1300]],
    "props.dagger.rotation": [[1.0, 90], [1.6, 450]],
    "props.dagger.opacity": [[0, 0], [0.9, 0], [1.0, 1], [1.6, 1], [1.8, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "power"), play(0, "hermes", "stance"),
    play(1.05, "hermes", "run"), afterimage(1.05, "hermes", 0.45),
    play(1.5, "hermes", "punch"),
    fx(1.6, "impact", { x: 380, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 380, y: 1300, duration: 0.6, scale: 1.5 }),
    play(1.6, "loki", "knocked"),
    play(2.4, "hermes", "stance"),
    play(3.2, "loki", "stance"),
    cam(1.2, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.6, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 Loki atingido, cai (fall 0.2s) e levanta RINDO encarando Hermes
// (rise 3.6s, laugh 4.0s); Hermes comemora e recompõe a guarda de frente. ----
scene({
  id: "shot03", dur: 5, actors: [{ ...LOKI, x: 248 }, { ...HERMES, x: 420 }],
  props: [{ id: "dust", art: DUST, x: 248, y: 1600, scale: 1.2, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CADA TRUQUE", "= + CAOS"], { y: 560, size: 100, gap: 125 })), txt("meter", meter("CAOS", 20))],
  tracks: {
    "actors.hermes.x": [[0, 420], [1.2, 420], [2.0, 560, "easeInOut"], [5, 560]],
    "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.5, 0.6], [4.8, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "hermes", "stance"),
    { at: 0.2, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(0.2, "loki", "down", { duration: 3.4 }),
    fx(1.0, "dust", { x: 248, y: 1600, duration: 1.2, scale: 1.5 }),
    play(1.2, "hermes", "cheer"),
    play(2.8, "hermes", "stance"),
    play(3.6, "loki", "rise", { duration: 1.2 }),
    faceR(3.6),
    play(4.0, "loki", "laugh"),
  ],
});

// ---- S04 ILUSÕES: Loki se multiplica (1.2/1.4s) — três Lokis em poses
// diferentes, todos encarando Hermes; Hermes confuso (scared/think, guarda),
// dash com afterimage e acerta a ilusão do meio (punch 5.0s, impacto 5.1s),
// que some em fumaça; Hermes recua DE FRENTE em guarda, Loki ri. ----
scene({
  id: "shot04", dur: 8,
  actors: [
    LOKI, HERMES,
    { id: "loki2", character: "loki", x: 480, y: GROUND, scale: 1.35, opacity: 0 },
    { id: "loki3", character: "loki", x: 150, y: GROUND, scale: 1.35, opacity: 0 },
  ],
  layers: [arena(), txt("txt", bigText(["O TRUQUE", "DE LOKI"], { y: 560, size: 100, gap: 125 })), txt("meter", meter("CAOS", 50))],
  tracks: {
    "actors.loki2.opacity": [[0, 0], [1.0, 0], [1.2, 0.85], [5.1, 0.85], [5.45, 0]],
    "actors.loki3.opacity": [[0, 0], [1.2, 0], [1.4, 0.85], [6.5, 0.85], [7.0, 0]],
    "actors.hermes.x": [[0, 770], [4.6, 770], [5.0, 595, "easeOut"], [5.6, 595], [6.4, 720, "easeInOut"], [8, 720]],
  },
  script: [
    faceR(0), faceL(0), faceR(0, "loki2"), faceR(0, "loki3"),
    play(0, "loki", "point"), play(0, "hermes", "stance"),
    play(1.0, "hermes", "scared"),
    play(1.2, "loki2", "power"), play(1.4, "loki3", "stance"),
    fx(1.2, "stars", { x: 480, y: 1300, duration: 0.7, scale: 1.3 }),
    fx(1.4, "stars", { x: 150, y: 1300, duration: 0.7, scale: 1.3 }),
    play(2.6, "loki", "laugh"),
    play(3.4, "hermes", "think"),
    play(4.2, "hermes", "stance"),
    play(4.6, "hermes", "run"), afterimage(4.6, "hermes", 0.4),
    play(5.0, "hermes", "punch"),
    fx(5.1, "impact", { x: 520, y: 1300, duration: 0.5, scale: 1.2 }),
    fx(5.1, "smoke", { x: 480, y: 1400, duration: 0.9, scale: 1.6 }),
    play(5.5, "loki", "laugh"),
    play(5.6, "hermes", "stance"),
    play(7.0, "loki", "power"),
  ],
});

// ---- S05 FOGO VERDE: Loki ergue as mãos (power) e a esfera cresce
// sincronizada (0.2->1.1 até 2.5s, burst 2.5/4.5s); Hermes em guarda recua
// DE FRENTE (770->845) sem virar as costas. ----
scene({
  id: "shot05", dur: 5.5, actors: [LOKI, HERMES],
  props: [{ id: "sphere", art: GREENSPHERE, x: 380, y: 1180, scale: 0.2, z: 5 }],
  layers: [arena(), txt("txt", bigText(["FOGO VERDE", "TUDO VIRA CINZA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter("CAOS", 50))],
  tracks: {
    "actors.hermes.x": [[0, 770], [0.5, 770], [2.5, 845, "easeInOut"], [5.5, 845]],
    "props.sphere.scale": [[0, 0.2], [2.5, 1.1], [4.5, 1.3]],
    "props.sphere.y": [[0, 1250], [2.5, 1180], [4.5, 1160]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "power"), play(0, "hermes", "stance"),
    { at: 0, action: "particles", preset: "sparks", x: 380, y: 1180, duration: 5.0, rate: 40, color: "#39d353" },
    fx(0.5, "fire", { x: 380, y: 1180, duration: 4.5, scale: 1.2 }),
    fx(2.5, "burst", { x: 380, y: 1180, duration: 0.8, scale: 1.5 }),
    fx(4.5, "burst", { x: 380, y: 1160, duration: 0.6, scale: 1.2 }),
    play(4.0, "hermes", "scared"),
    play(4.8, "hermes", "stance"),
  ],
});

// ---- S06 ATRAVESSA O FOGO: Hermes dash com afterimage encarando através das
// chamas (1.2-2.0s, 770->520, burst ao cruzar a chama em ~1.65s), sai do outro
// lado em guarda/power 3.8s; Loki recua DE FRENTE (310->200) em power. ----
scene({
  id: "shot06", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "flame", art: GREENFLAME, x: 430, y: 1350, scale: 1.0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter("CAOS", 50))],
  tracks: {
    "actors.hermes.x": [[0, 770], [1.2, 770], [2.0, 520, "easeOut"], [5, 520]],
    "actors.loki.x": [[0, 310], [1.2, 310], [2.2, 200, "easeInOut"], [5, 200]],
    "props.flame.opacity": [[0, 1], [1.65, 1], [2.5, 0.6], [4.8, 0]],
    "props.flame.scale": [[0, 1.0], [1.65, 1.35], [2.2, 0.8]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "hermes", "stance"), play(0, "loki", "power"),
    fx(0.8, "fire", { x: 430, y: 1350, duration: 0.7, scale: 1.4 }),
    play(1.2, "hermes", "run"), afterimage(1.2, "hermes", 0.8),
    fx(1.65, "burst", { x: 430, y: 1350, duration: 0.6, scale: 1.3 }),
    play(2.1, "hermes", "stance"),
    play(3.8, "hermes", "power"),
  ],
});

// ---- S07 CADUCEU: Hermes dash encarando com afterimage (0.8-1.45s,
// 700->600), golpe de caduceu (punch 1.5s, prop balança até o contato),
// impacto 1.6s, Loki knocked para trás encarando; Hermes NÃO volta de costas
// — footwork de frente em guarda (600->680, 3.2-4.0s). ----
scene({
  id: "shot07", dur: 5, actors: [{ ...LOKI, x: 480 }, { ...HERMES, x: 700 }],
  props: [{ id: "caduceus", art: CADUCEUS, x: 640, y: 1300, scale: 0.8, rotation: -30, z: 5 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter("CAOS", 80))],
  tracks: {
    "actors.hermes.x": [[0, 700], [0.8, 700], [1.45, 600, "easeOut"], [3.2, 600], [4.0, 680, "easeInOut"], [5, 680]],
    "actors.loki.x": [[0, 480], [1.6, 480], [1.95, 402, "easeOut"], [5, 402]],
    "props.caduceus.x": [[0, 640], [0.8, 640], [1.45, 545], [1.6, 520], [2.2, 555], [4.0, 635]],
    "props.caduceus.rotation": [[0, -30], [1.45, -30], [1.6, -95], [2.2, -45], [5, -30]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "stance"), play(0, "hermes", "stance"),
    play(0.8, "hermes", "run"), afterimage(0.8, "hermes", 0.65),
    play(1.5, "hermes", "punch"),
    fx(1.6, "impact", { x: 520, y: 1400, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 520, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "stars", { x: 520, y: 1400, duration: 0.6, scale: 1.3 }),
    play(1.6, "loki", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.2, "hermes", "stance"),
    play(2.8, "loki", "stance"),
  ],
});

// ---- S08 SERPENTE: Loki vira serpente em fumaça (1.0-1.2s) e avança
// rastejando encarando Hermes (310->565, ondulando em y/rotação); Hermes
// esquiva lateral encarando — salto com afterimage (2.6-3.2s, 770->855,
// arco em y) e pousa em guarda. ----
scene({
  id: "shot08", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "serpent", art: SERPENT, x: 310, y: 1500, scale: 1.0, opacity: 0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["CARDÁPIO: VOCÊ"], { y: 560, size: 110 })), txt("meter", meter("CAOS", 80))],
  tracks: {
    "actors.loki.opacity": [[0, 1], [1.0, 1], [1.2, 0], [5.0, 0]],
    "actors.hermes.x": [[0, 770], [2.6, 770], [3.2, 855, "easeOut"], [5, 855]],
    "actors.hermes.y": [[0, GROUND], [2.6, GROUND], [2.9, GROUND - 190, "easeOut"], [3.2, GROUND, "easeIn"], [5, GROUND]],
    "props.serpent.opacity": [[0, 0], [1.0, 0], [1.2, 1], [5.0, 1]],
    "props.serpent.x": [[1.2, 310], [3.4, 565, "easeInOut"], [5, 565]],
    "props.serpent.y": [[1.2, 1500], [1.7, 1478], [2.2, 1502], [2.7, 1478], [3.2, 1502], [3.7, 1488], [5, 1495]],
    "props.serpent.rotation": [[1.2, 0], [1.7, -7], [2.2, 6], [2.7, -7], [3.2, 6], [5, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "power"), play(0, "hermes", "stance"),
    fx(1.0, "smoke", { x: 310, y: 1500, duration: 0.8, scale: 1.5 }),
    fx(1.0, "stars", { x: 310, y: 1400, duration: 0.7, scale: 1.3 }),
    set(0, "hermes", "controls.emotion", "determined"),
    play(1.2, "hermes", "point"),
    play(2.2, "hermes", "stance"),
    play(2.6, "hermes", "jump"), afterimage(2.6, "hermes", 0.6),
    play(3.3, "hermes", "stance"),
    fx(3.5, "stars", { x: 640, y: 1450, duration: 0.6, scale: 1.1 }),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 5 }),
  ],
});

// ---- S09 CHOQUE: os dois avançam encarando (0.8-1.95s), punch dos dois em
// 1.8s, adaga e caduceu se encontram no centro (540) no instante da explosão
// (2.0s) e os dois são jogados para trás encarando (knocked 2.0s, sincronizado
// — antes era 3.2s, dessincronizado), arena racha; recompõem a guarda 3.4s. ----
scene({
  id: "shot09", dur: 5, actors: [{ ...LOKI, x: 420 }, { ...HERMES, x: 660 }],
  props: [
    { id: "dagger", art: DAGGER, x: 480, y: 1300, scale: 1.0, rotation: -70, z: 5 },
    { id: "caduceus", art: CADUCEUS, x: 600, y: 1300, scale: 0.8, rotation: 60, z: 5 },
  ],
  layers: [arena(true), txt("txt", bigText(["PERDIDO PRA SEMPRE"], { y: 560, size: 90 })), txt("meter", meter("CAOS", 100))],
  tracks: {
    "actors.loki.x": [[0, 420], [0.8, 420], [1.95, 478, "easeIn"], [2.0, 478], [2.5, 362, "easeOut"], [5, 362]],
    "actors.hermes.x": [[0, 660], [0.8, 660], [1.95, 602, "easeIn"], [2.0, 602], [2.5, 718, "easeOut"], [5, 718]],
    "props.dagger.x": [[0, 480], [0.8, 480], [2.0, 540]],
    "props.caduceus.x": [[0, 600], [0.8, 600], [2.0, 540]],
    "props.dagger.opacity": [[0, 1], [1.95, 1], [2.05, 0]],
    "props.caduceus.opacity": [[0, 1], [1.95, 1], [2.05, 0]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "power"), play(0, "hermes", "power"),
    afterimage(1.4, "hermes", 0.55),
    play(1.8, "loki", "punch"), play(1.8, "hermes", "punch"),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(2.0, "loki", "knocked"), play(2.0, "hermes", "knocked"),
    play(3.4, "loki", "stance"), play(3.4, "hermes", "stance"),
  ],
});

// ---- S10 poeira baixa: os dois de pé em guarda encarando, tontos -> decididos
// em 3.5s e dão um passo um para o outro, de frente. ----
scene({
  id: "shot10", dur: 5, actors: [{ ...LOKI, x: 362 }, { ...HERMES, x: 718 }],
  props: [{ id: "dust", art: DUST, x: 540, y: 1500, scale: 2.2, z: 4 }],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter("CAOS", 100))],
  tracks: {
    "actors.loki.x": [[0, 362], [3.5, 362], [4.5, 400, "easeInOut"], [5, 400]],
    "actors.hermes.x": [[0, 718], [3.5, 718], [4.5, 680, "easeInOut"], [5, 680]],
    "props.dust.opacity": [[0, 1], [3.0, 0.7], [4.8, 0.15]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "loki", "stance"), play(0, "hermes", "stance"),
    set(0, "loki", "controls.emotion", "dizzy"),
    set(0, "hermes", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    set(3.5, "loki", "controls.emotion", "determined"),
    set(3.5, "hermes", "controls.emotion", "determined"),
    play(3.5, "loki", "power"), play(3.5, "hermes", "power"),
  ],
});

// ---- S11 CADUCEU ADORMECE: Hermes gira o caduceu (power + prop girando
// 0.6-1.2s), o efeito de sono sai em 1.2s (beam/stars, segundos originais),
// Loki cambaleia encarando (knocked 1.4s, desliza para trás de frente), cai
// dormindo (fall 1.6s) com Zzz subindo; Hermes pose de vencedor 3.0s. ----
scene({
  id: "shot11", dur: 5, actors: [LOKI, HERMES],
  props: [
    { id: "caduceus", art: CADUCEUS, x: 700, y: 1220, scale: 0.8, rotation: 0, z: 5 },
    { id: "zzz", art: ZZZ, x: 300, y: 1250, scale: 0.4, opacity: 0, z: 6 },
  ],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter("CAOS", 100))],
  tracks: {
    "actors.loki.x": [[0, 310], [1.4, 310], [1.9, 268, "easeOut"], [5, 268]],
    "props.caduceus.rotation": [[0, 0], [0.6, 0], [1.2, 720, "easeIn"], [2.0, 735], [3.0, 720], [5, 720]],
    "props.caduceus.x": [[0, 700], [1.2, 660], [3.0, 700], [5, 700]],
    "props.caduceus.y": [[0, 1220], [1.2, 1180], [3.0, 1050], [5, 1050]],
    "props.zzz.opacity": [[0, 0], [1.9, 0], [2.2, 1], [5, 1]],
    "props.zzz.scale": [[1.9, 0.4], [3.2, 0.85], [5, 1.0]],
    "props.zzz.y": [[1.9, 1300], [5, 1120]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "hermes", "power"), play(0, "loki", "stance"),
    set(0, "hermes", "controls.emotion", "angry"),
    fx(1.2, "beam", { actor: "hermes", anchor: "hand", x: 380, y: 1300, duration: 0.9, scale: 1.6 }),
    fx(1.2, "stars", { x: 380, y: 1300, duration: 0.8, scale: 1.8 }),
    play(1.4, "loki", "knocked"),
    { at: 1.6, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(1.6, "loki", "down", { duration: 3.2 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    play(2.2, "hermes", "stance"),
    play(3.0, "hermes", "pointUp"),
  ],
});

// ---- S12 HERMES VENCE + CTA: Hermes comemora encarando (cheer/pointUp,
// caduceu erguido), Loki dormindo no chão com Zzz. Ninguém de costas. ----
scene({
  id: "shot12", dur: 5.5, actors: [{ ...LOKI, x: 268 }, HERMES],
  props: [
    { id: "caduceus", art: CADUCEUS, x: 700, y: 1050, scale: 0.9, rotation: -30, z: 5 },
    { id: "zzz", art: ZZZ, x: 290, y: 1180, scale: 0.9, opacity: 1, z: 6 },
  ],
  layers: [
    arena(true),
    txt("win", bigText(["HERMES VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A DUPLA!"], { y: 640, size: 58, gap: 76, fill: "#ffffff" })),
    txt("meter", meter("CAOS", 100)),
  ],
  tracks: {
    "props.caduceus.y": [[0, 1050], [1.5, 960, "easeOut"], [5.5, 960]],
    "props.zzz.y": [[0, 1180], [5.5, 1040]],
    "props.zzz.scale": [[0, 0.9], [5.5, 1.1]],
  },
  script: [
    faceR(0), faceL(0),
    play(0, "hermes", "cheer"),
    play(1.5, "hermes", "pointUp"),
    play(3.2, "hermes", "cheer"),
    { at: 0.2, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(1.2, "loki", "down", { duration: 4.3 }),
    fx(0.5, "stars", { actor: "hermes", anchor: "head", duration: 1.5, scale: 1.2 }),
  ],
});

console.log("wrote 14 scenes");
