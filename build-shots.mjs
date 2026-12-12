// Builds all shot scenes for Loki vs Hermes (animeStudio, 1080x1920, 30fps).
// Narration is muxed later with ffmpeg; scenes render silent.
// HERMES VENCE — see README.md for the mythological reasoning and sources.
import { writeFileSync } from "node:fs";
import { arenaSVG, DAGGER, CADUCEUS, GREENFLAME, GREENSPHERE, SERPENT, FLAME, BOLT_WHITE, DUST, bigText, meter, vsCardBG, vsCardFG, hermesCard, locationCard, VS_PROP, BANNER_PROP } from "./art.mjs";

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

// ---- S01 entrada (narration 4.01s) — flames flank the title, white bolt beside the VS ----
scene({
  id: "shot01", dur: 5, actors: [LOKI, HERMES],
  props: [
    { id: "flameL", art: GREENFLAME, x: 130, y: 700, scale: 1.0, z: 5 },
    { id: "flameR", art: FLAME, x: 950, y: 700, scale: 1.0, z: 5 },
    { id: "boltW", art: BOLT_WHITE, x: 880, y: 620, scale: 0.9, z: 5 },
    { id: "dagger", art: DAGGER, x: 250, y: 1150, scale: 0.7, z: 5 },
    { id: "caduceus", art: CADUCEUS, x: 830, y: 1150, scale: 0.7, z: 5 },
  ],
  layers: [arena(), txt("names", bigText(["LOKI", "VS", "HERMES"], { y: 620, size: 120, gap: 150 })), txt("meter", meter("CAOS", 20))],
  script: [
    play(0, "loki", "stance"), play(0, "hermes", "stance"),
    fx(0, "fire", { x: 130, y: 700, duration: 5, scale: 0.6 }),
    fx(0, "fire", { x: 950, y: 700, duration: 5, scale: 0.6 }),
    play(3.0, "loki", "power"), play(3.0, "hermes", "power"),
    cam(0, { zoom: 1.0, duration: 5 }), cam(3.0, { zoom: 1.05, duration: 2 }),
  ],
});

// ---- S02 Hermes some e acerta em cheio; a adaga de Loki passa no vazio ----
scene({
  id: "shot02", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "dagger", art: DAGGER, x: 380, y: 1386, scale: 1.0, z: 5 }],
  layers: [arena(), txt("crash", bigText(["CRASH!"], { y: 1000, size: 170 })), txt("meter", meter("CAOS", 20))],
  tracks: {
    "props.dagger.x": [[1.0, 380], [1.6, 700]],
    "props.dagger.y": [[1.0, 1386], [1.6, 1300]],
    "props.dagger.opacity": [[0, 0], [0.9, 0], [1.0, 1], [1.6, 1], [1.8, 0]],
  },
  script: [
    play(0, "loki", "power"), play(0, "hermes", "idle"),
    { at: 0.8, actor: "hermes", action: "walkTo", x: 420, y: GROUND, duration: 0.7, clip: "run" },
    play(1.5, "hermes", "punch"),
    fx(1.6, "impact", { x: 380, y: 1300, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 380, y: 1300, duration: 0.6, scale: 1.5 }),
    play(1.7, "loki", "knocked"),
    cam(1.2, { x: 700, y: 1250, zoom: 1.15, duration: 0.6 }),
    cam(2.6, { x: 540, y: 960, zoom: 1.0, duration: 0.8 }),
  ],
});

// ---- S03 Loki atingido, cai e levanta rindo ----
scene({
  id: "shot03", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "dust", art: DUST, x: 310, y: 1600, scale: 1.2, z: 4 }],
  layers: [arena(), txt("txt", bigText(["CADA TRUQUE", "= + CAOS"], { y: 560, size: 100, gap: 125 })), txt("meter", meter("CAOS", 20))],
  tracks: { "props.dust.opacity": [[0, 0], [0.9, 0], [1.0, 1], [3.5, 0.6], [4.8, 0]] },
  script: [
    { at: 0.2, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(0.2, "loki", "down", { duration: 3.4 }),
    fx(1.0, "dust", { x: 310, y: 1600, duration: 1.2, scale: 1.5 }),
    play(1.2, "hermes", "cheer"),
    play(3.6, "loki", "rise", { duration: 1.2 }),
    play(4.0, "loki", "laugh"),
  ],
});

// ---- S04 ilusões de Loki: três Lokis (narration 5.58s) ----
scene({
  id: "shot04", dur: 8,
  actors: [
    LOKI, HERMES,
    { id: "loki2", character: "loki", x: 480, y: GROUND, scale: 1.35, opacity: 0 },
    { id: "loki3", character: "loki", x: 200, y: GROUND, scale: 1.35, opacity: 0 },
  ],
  layers: [arena(), txt("txt", bigText(["O TRUQUE", "DE LOKI"], { y: 560, size: 100, gap: 125 })), txt("meter", meter("CAOS", 50))],
  tracks: {
    "actors.loki2.opacity": [[0, 0], [1.0, 0], [1.2, 0.85], [6.5, 0.85], [7.0, 0]],
    "actors.loki3.opacity": [[0, 0], [1.2, 0], [1.4, 0.85], [6.5, 0.85], [7.0, 0]],
  },
  script: [
    play(0, "loki", "point"), play(0, "hermes", "idle"),
    play(1.0, "hermes", "scared"),
    play(1.2, "loki2", "stance"), play(1.4, "loki3", "stance"),
    fx(1.2, "stars", { x: 480, y: 1300, duration: 0.7, scale: 1.3 }),
    fx(1.4, "stars", { x: 200, y: 1300, duration: 0.7, scale: 1.3 }),
    play(2.6, "loki", "laugh"),
    play(4.0, "hermes", "think"),
    play(5.0, "hermes", "point"),
    play(7.0, "loki", "power"),
  ],
});

// ---- S05 esfera gigante de fogo verde ----
scene({
  id: "shot05", dur: 5.5, actors: [LOKI, HERMES],
  props: [{ id: "sphere", art: GREENSPHERE, x: 380, y: 1180, scale: 0.2, z: 5 }],
  layers: [arena(), txt("txt", bigText(["FOGO VERDE", "TUDO VIRA CINZA"], { y: 560, size: 90, gap: 112 })), txt("meter", meter("CAOS", 50))],
  tracks: {
    "props.sphere.scale": [[0, 0.2], [2.5, 1.1], [4.5, 1.3]],
    "props.sphere.y": [[0, 1250], [2.5, 1180], [4.5, 1160]],
  },
  script: [
    play(0, "loki", "power"), play(0, "hermes", "idle"),
    { at: 0, action: "particles", preset: "sparks", x: 380, y: 1180, duration: 5.0, rate: 40, color: "#39d353" },
    fx(0.5, "fire", { x: 380, y: 1180, duration: 4.5, scale: 1.2 }),
    fx(2.5, "burst", { x: 380, y: 1180, duration: 0.8, scale: 1.5 }),
    fx(4.5, "burst", { x: 380, y: 1160, duration: 0.6, scale: 1.2 }),
    play(4.0, "hermes", "scared"),
  ],
});

// ---- S06 Hermes atravessa o fogo em velocidade ----
scene({
  id: "shot06", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "flame", art: GREENFLAME, x: 430, y: 1350, scale: 1.0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["VOCÊ SOBREVIVEU"], { y: 560, size: 100 })), txt("meter", meter("CAOS", 50))],
  tracks: { "props.flame.opacity": [[0, 1], [2.5, 0.6], [4.8, 0]] },
  script: [
    play(0, "hermes", "stance"), play(0, "loki", "power"),
    fx(0.8, "fire", { x: 430, y: 1350, duration: 0.7, scale: 1.4 }),
    { at: 1.2, actor: "hermes", action: "walkTo", x: 520, y: GROUND, duration: 2.5, clip: "run" },
    { at: 1.2, actor: "loki", action: "walkTo", x: 200, y: GROUND, duration: 2.5, clip: "walk" },
    play(3.8, "hermes", "power"),
  ],
});

// ---- S07 golpe do caduceu ----
scene({
  id: "shot07", dur: 5, actors: [{ ...LOKI, x: 480 }, { ...HERMES, x: 700 }],
  props: [{ id: "caduceus", art: CADUCEUS, x: 620, y: 1300, scale: 0.8, rotation: -30, z: 5 }],
  layers: [arena(), txt("txt", bigText(["CRASH!"], { y: 560, size: 150 })), txt("meter", meter("CAOS", 80))],
  script: [
    play(0, "loki", "idle"), play(0, "hermes", "idle"),
    { at: 0.8, actor: "hermes", action: "walkTo", x: 600, y: GROUND, duration: 0.7, clip: "run" },
    play(1.5, "hermes", "punch"),
    fx(1.6, "impact", { x: 520, y: 1400, duration: 0.6, scale: 1.4 }),
    fx(1.6, "burst", { x: 520, y: 1400, duration: 0.6, scale: 1.5 }),
    fx(1.6, "stars", { x: 520, y: 1400, duration: 0.6, scale: 1.3 }),
    play(1.7, "loki", "knocked"),
    { at: 1.6, action: "shake", duration: 0.4, amount: 14 },
    play(2.8, "loki", "idle"),
    { at: 3.2, actor: "hermes", action: "walkTo", x: 700, y: GROUND, duration: 1.0, clip: "walk" },
  ],
});

// ---- S08 Loki vira serpente ----
scene({
  id: "shot08", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "serpent", art: SERPENT, x: 310, y: 1500, scale: 1.0, opacity: 0, z: 5 }],
  layers: [arena(), txt("txt", bigText(["CARDÁPIO: VOCÊ"], { y: 560, size: 110 })), txt("meter", meter("CAOS", 80))],
  tracks: {
    "actors.loki.opacity": [[0, 1], [1.0, 1], [1.2, 0], [5.0, 0]],
    "props.serpent.opacity": [[0, 0], [1.0, 0], [1.2, 1], [5.0, 1]],
  },
  script: [
    play(0, "loki", "power"), play(0, "hermes", "power"),
    fx(1.0, "smoke", { x: 310, y: 1500, duration: 0.8, scale: 1.5 }),
    fx(1.0, "stars", { x: 310, y: 1400, duration: 0.7, scale: 1.3 }),
    set(0, "hermes", "controls.emotion", "determined"),
    play(1.2, "hermes", "point"),
    cam(0, { x: 540, y: 1100, zoom: 0.92, duration: 5 }),
  ],
});

// ---- S09 choque, explosão, arena racha ----
scene({
  id: "shot09", dur: 5, actors: [{ ...LOKI, x: 420 }, { ...HERMES, x: 660 }],
  props: [
    { id: "dagger", art: DAGGER, x: 480, y: 1300, scale: 1.0, rotation: -70, z: 5 },
    { id: "caduceus", art: CADUCEUS, x: 600, y: 1300, scale: 0.8, rotation: 60, z: 5 },
  ],
  layers: [arena(true), txt("txt", bigText(["PERDIDO PRA SEMPRE"], { y: 560, size: 90 })), txt("meter", meter("CAOS", 100))],
  tracks: {
    "props.dagger.x": [[0, 480], [1.8, 540]],
    "props.caduceus.x": [[0, 600], [1.8, 540]],
    "props.dagger.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
    "props.caduceus.opacity": [[0, 1], [1.9, 1], [2.0, 0]],
  },
  script: [
    play(0, "loki", "power"), play(0, "hermes", "power"),
    fx(2.0, "explosion", { x: 540, y: 1300, duration: 1.2, scale: 3.0 }),
    fx(2.0, "shockwave", { x: 540, y: 1300, duration: 1.0, scale: 2.5 }),
    fx(2.2, "burst", { x: 540, y: 1300, duration: 0.8, scale: 2.0 }),
    { at: 2.0, action: "shake", duration: 0.6, amount: 22 },
    { at: 2.0, action: "particles", preset: "debris", x: 540, y: 1300, duration: 1.5, burst: 40, color: "#8a7a5a" },
    play(3.2, "loki", "knocked"), play(3.2, "hermes", "knocked"),
  ],
});

// ---- S10 poeira baixa ----
scene({
  id: "shot10", dur: 5, actors: [LOKI, HERMES],
  props: [{ id: "dust", art: DUST, x: 540, y: 1500, scale: 2.2, z: 4 }],
  layers: [arena(true), txt("txt", bigText(["OS DOIS", "DE PÉ!"], { y: 560, size: 110, gap: 130 })), txt("meter", meter("CAOS", 100))],
  tracks: { "props.dust.opacity": [[0, 1], [3.0, 0.7], [4.8, 0.15]] },
  script: [
    play(0, "loki", "idle"), play(0, "hermes", "idle"),
    set(0, "loki", "controls.emotion", "dizzy"),
    set(0, "hermes", "controls.emotion", "dizzy"),
    fx(0.2, "smoke", { x: 540, y: 1500, duration: 2.5, scale: 2.5 }),
    set(3.5, "loki", "controls.emotion", "determined"),
    set(3.5, "hermes", "controls.emotion", "determined"),
    play(3.5, "loki", "stance"), play(3.5, "hermes", "stance"),
  ],
});

// ---- S11 golpe final de Hermes: o caduceu adormece Loki ----
scene({
  id: "shot11", dur: 5, actors: [LOKI, HERMES],
  layers: [arena(true), txt("txt", bigText(["NÃO SOBREVIVEU"], { y: 560, size: 110 })), txt("meter", meter("CAOS", 100))],
  script: [
    play(0, "hermes", "power"), play(0, "loki", "idle"),
    set(0, "hermes", "controls.emotion", "angry"),
    fx(1.2, "beam", { actor: "hermes", anchor: "hand", x: 380, y: 1300, duration: 0.9, scale: 1.6 }),
    fx(1.2, "stars", { x: 380, y: 1300, duration: 0.8, scale: 1.8 }),
    play(1.4, "loki", "knocked"),
    { at: 1.6, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(1.6, "loki", "down", { duration: 3.2 }),
    { at: 1.3, action: "shake", duration: 0.4, amount: 16 },
    play(3.0, "hermes", "pointUp"),
  ],
});

// ---- S12 Hermes vence + CTA ----
scene({
  id: "shot12", dur: 5.5, actors: [LOKI, HERMES],
  props: [{ id: "caduceus", art: CADUCEUS, x: 620, y: 1000, scale: 0.9, rotation: -30, z: 5 }],
  layers: [
    arena(true),
    txt("win", bigText(["HERMES VENCE!"], { y: 420, size: 120 })),
    txt("cta", bigText(["COMENTA A DUPLA!"], { y: 640, size: 58, gap: 76, fill: "#ffffff" })),
    txt("meter", meter("CAOS", 100)),
  ],
  script: [
    play(0, "hermes", "cheer"),
    play(1.5, "hermes", "pointUp"),
    { at: 0.2, actor: "loki", action: "fall", side: "back", duration: 1.0 },
    play(1.2, "loki", "down", { duration: 4.3 }),
    fx(0.5, "stars", { actor: "hermes", anchor: "head", duration: 1.5, scale: 1.2 }),
  ],
});

console.log("wrote 14 scenes");
