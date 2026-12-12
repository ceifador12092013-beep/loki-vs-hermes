# Loki vs Hermes — 1080x1920, 30 fps, ~74 s

Vídeo 2D chapado (traço grosso, vertical 9:16) feito com **animeStudio**
(TypeScript, sem Manim, sem Remotion, sem voxel). **HERMES VENCE.**
Mitologia original, sem Marvel, sem filme, sem roleta, sem historinha.

Adaptado do template Odin vs Zeus v4 (mesmo diretório de origem, criado
neste workspace a pedido do Daniel, com autorização explícita dele para
adaptar o template para os próximos vídeos). Mesma estrutura de 14 shots,
mesmo cartão VS animado, novos personagens, nova arena e nova narração.

## Quem vence e por quê (mitologia original)

**HERMES VENCE!** Cinco motivos, todos nas fontes originais:

1. **Imortalidade de verdade.** Os deuses gregos são verdadeiramente
   imortais e não podem morrer; os deuses nórdicos estão fadados a morrer
   no Ragnarök — e o próprio Loki morre lá, morto por Heimdall (e matando
   Heimdall junto). É a mesma lógica que fez Zeus vencer Odin no vídeo
   anterior: força bruta imortal contra um deus com a morte marcada.
2. **Velocidade absoluta.** Hermes é o mais rápido de todos os deuses:
   sandálias aladas (*talaria*), atravessa os mundos num instante, e
   ninguém consegue pegá-lo. As ilusões e as adagas de Loki não acertam
   o que ele não consegue alcançar.
3. **O caduceu adormece.** Hermes adormeceu Argos, o gigante de cem
   olhos que nunca dormia, e depois o decapitou — o truque exato que
   derrota Loki: botar o trapaceiro para dormir (S11 do vídeo).
4. **Loki pode ser pego e amarrado.** Os deuses o capturaram (Thor o
   pegou como salmão no rio) e o amarraram a três pedras com as entranhas
   do próprio filho, com uma serpente pingando veneno no rosto dele.
   Ele não é intocável. Hermes, ao contrário, nunca foi pego nem punido:
   os truques dele renderam um cargo no Olimpo.
5. **Hermes tem morte em combate no currículo.** Além de Argos, ele
   ajudou Perseu a matar a Medusa (emprestou as sandálias aladas e a
   foice). As mortes de Loki são por procuração e truque — Baldr morreu
   pela mão do cego Höðr, guiada por Loki, não pela mão dele.

Fontes:

- Hermes — poderes, velocidade, caduceu, Argos, psicopompo:
  https://en.wikipedia.org/wiki/Hermes
- Comparação direta Loki × Hermes (o fim de cada um: Hermes integrado e
  recompensado; Loki expulso e amarrado; deuses gregos × destino nórdico):
  https://www.greekmythology.com/Myths/The_Myths/Greek_vs_Norse_Mythology/greek_vs_norse_mythology.html
- Tricksters comparados (o truque de Hermes rende um cargo; o de Loki
  rende correntes): https://mythosdata.dev/k/trickster-gods-compared
- Loki × Hermes, lado a lado: https://mythsatlas.com/connections/loki-and-hermes/
- Loki — metamorfose, morte de Baldr, amarrado às três pedras, Ragnarök:
  https://www.norsegods.org/gods/loki
- A amarração de Loki (EBSCO, Research Starters):
  https://www.ebsco.com/research-starters/literature-and-writing/loki-bound/

## Stack

- **animeStudio 0.6.2** (MIT) — `@anime-studio/core`, `@anime-studio/kit`,
  `@anime-studio/cli` (`toon`). Personagens `cartoonCharacter()` + injeções de
  SVG por código (chifres de Loki, capacete alado e sandálias aladas de
  Hermes) e adereços SVG (adaga, caduceu, fogo verde, serpente) animados por
  `tracks`. FX do motor: lightning, explosion, shockwave, impact, beam,
  dust, smoke, stars. Enums de `cartoonCharacter` conferidos no
  `dist/cartoon/look.d.ts` do kit 0.6.2.
- **rsvg-convert** (librsvg2-bin, LGPL) — rasterização dos frames SVG do
  `toon video`.
- **ffmpeg** — concatenação dos shots e mixagem da narração.
- **Narração pt-BR v2 (energizante)** — voz `avocado_v2:MAI_03_pt_br`.
  Energia veio de texto exclamativo, `--speed 110` e loudnorm −16 LUFS +
  volume 1.3 no mix. Arquivos em `audio_v2_energetica/` (total 48,8 s) e
  completo em `audio_v2_energetica/narr-v2-completa.mp3`.
- **Efeitos sonoros sintetizados** — `sfx/` (10 arquivos, ver
  `sfx/SFX-SOURCES.md`): zap, trovão, explosão, adaga, fogo, ilusão,
  velocidade, caduceu, zumbido mágico, impacto. 100% sintetizados com
  Python (numpy/scipy, `synth-sfx.py`), CC0, sem samples de terceiros.
  Mix por shot em `mux-shot.sh` (narração sempre por cima, exceto a
  explosão do S09).

## Como renderizar — GitHub Actions (caminho oficial)

Estimativa: **~10-15 min** no total. Os 14 shots rodam EM PARALELO (um job
por shot); localmente, sequencial, levava ~90 min. Em repositório PÚBLICO
no GitHub, o Actions é grátis e sem limite de minutos.

1. Crie um repositório **PÚBLICO** no GitHub (ex.: `loki-vs-hermes`).
   Não suba nada por conta própria para um repositório que não seja o seu —
   o Daniel decide o repositório.
2. Suba o conteúdo DESTE diretório (o ZIP `loki-vs-hermes-codigo.zip`):
   pode ser pela página do GitHub (Add file → Upload files) ou por git:
   ```bash
   git init && git add . && git commit -m "Loki vs Hermes"
   git remote add origin https://github.com/SEU-USUARIO/loki-vs-hermes.git
   git push -u origin main
   ```
3. No GitHub, aba **Actions** → workflow **"Render Loki vs Hermes"** →
   **Run workflow** (ou faça um push na main — o workflow também roda).
4. Aguarde o job `assemble` terminar (os 14 jobs de `render` terminam
   primeiro, em paralelo).
5. Na página da execução do workflow, baixe o artifact
   **loki-vs-hermes-final** — é o `loki-vs-hermes-final.mp4`
   (1080x1920, 30 fps, com narração + efeitos).
6. Os 14 shots separados também ficam nos artifacts `renders-shotXX`
   (7 dias de retenção; o final fica 30 dias).

**NADA foi renderizado localmente nesta versão.** A renderização é feita
pelo GitHub Actions (ver acima). Os arquivos `*.toon.json` (Loki e Hermes)
não vão no ZIP: são gerados pelo workflow (`build-chars.mjs` +
`customize.mjs`) antes de renderizar.

## Como rodar localmente (alternativa, lento)

```bash
sudo apt-get install -y librsvg2-bin   # rsvg-convert
npm install                            # @anime-studio/core @anime-studio/kit
npm install -g @anime-studio/cli       # comando `toon`
node build-chars.mjs && node customize.mjs   # Loki, Hermes (+ detalhes SVG)
node build-shots.mjs                   # gera shot00a..shot12 .scene.json
./render-all.sh                        # renderiza cada shot em renders/*.mp4
./assemble.sh                          # muxa narração+efeitos e monta o final
```

Saída: `loki-vs-hermes-final.mp4` (1080x1920, 30 fps, com áudio).

## Shots

| # | Duração | Conteúdo |
|---|---------|----------|
| 00b | 2,5 s | Cartão de local: PONTE BIFROST / ONDE OS MUNDOS SE ENCONTRAM |
| 00c | 2,5 s | Cartão individual: HERMES (poderes com barras, PODER: "ninguém pega o mensageiro", selo "ESCOLHIDO"); embaixo "HERMES VS LOKI / BATALHA DE DEUSES!" |
| 00a | 5,0 s | **Cartão VS ANIMADO:** LOKI verde em cima, HERMES vermelho embaixo, diagonal rasgada, VS gigante com slam e pulso, faixa "NÃO OLHE!", chamas e relâmpago branco. Pílulas "BATALHA" (em cima) e "HERMES VS LOKI" (embaixo) |
| 01 | 5 s | Entrada Loki vs Hermes, adaga e caduceu, chamas verde e laranja nas laterais, relâmpago branco ao lado do VS, medidor CAOS 20% |
| 02 | 5 s | Hermes some e acerta em cheio; a adaga de Loki passa no vazio; "CRASH!" |
| 03 | 5 s | Loki cai e levanta rindo; "CADA TRUQUE = + CAOS" |
| 04 | 8 s | Ilusões: três Lokis de uma vez; "O TRUQUE DE LOKI"; CAOS 50% |
| 05 | 5,5 s | Esfera gigante de fogo verde; "FOGO VERDE / TUDO VIRA CINZA" |
| 06 | 5 s | Hermes atravessa o fogo em velocidade; "VOCÊ SOBREVIVEU" |
| 07 | 5 s | Golpe do caduceu; "CRASH!"; CAOS 80% |
| 08 | 5 s | Loki vira serpente; "CARDÁPIO: VOCÊ" |
| 09 | 5 s | Choque adaga × caduceu, explosão, arena racha; "PERDIDO PRA SEMPRE"; CAOS 100% |
| 10 | 5 s | Poeira baixa; "OS DOIS DE PÉ!" |
| 11 | 5 s | Golpe final: o caduceu adormece Loki, ele cai; "NÃO SOBREVIVEU" |
| 12 | 5,5 s | "HERMES VENCE!" + CTA "COMENTA A DUPLA!" |

## Frases na tela (estilo @roletadofolcloreofc, exatas/adaptadas)

Frases de 2–5 palavras em CAIXA ALTA, pergunta/desafio, sem rótulo de
atacante/defensor (ordem do Daniel: é BATALHA). "ZÁS!" não existe no
referencial — o impacto é "CRASH!" (amarelo, estilo quadrinhos, com linhas
de movimento), a única onomatopeia vista nos vídeos. Faixa do cartão VS:
"NÃO OLHE!". Textos por shot na tabela acima. Narração v2 S12: "Hermes
vence! O mais rápido de todos! Comenta a dupla!"

## Narração v2 (texto exato, por shot)

| Arquivo | Duração | Texto |
|---|---|---|
| `s01.mp3` | 4,01 s | Loki contra Hermes! Trapaça contra velocidade! Quem vence?! |
| `s02.mp3` | 4,23 s | Hermes some! Rápido demais! E acerta em cheio! CRASH! |
| `s03.mp3` | 4,34 s | Loki cai! Mas levanta rindo! Cada truque é mais caos! |
| `s04.mp3` | 5,58 s | O truque de Loki! Três Lokis de uma vez! Qual é o de verdade? Hermes não sabe! |
| `s05.mp3` | 4,01 s | Fogo verde! Loki joga tudo! A arena inteira em chamas! |
| `s06.mp3` | 4,01 s | Hermes atravessa o fogo! Rápido demais! Você sobreviveu! |
| `s07.mp3` | 3,69 s | O caduceu acerta! CRASH! Loki sente o golpe! |
| `s08.mp3` | 4,38 s | Loki vira serpente! Cardápio: você! Hermes nem pisca! |
| `s09.mp3` | 3,61 s | Adaga contra caduceu! Explosão! A arena racha! |
| `s10.mp3` | 3,07 s | A poeira baixa! Os dois de pé! Quem ainda aguenta?! |
| `s11.mp3` | 3,87 s | Hermes gira o caduceu! Loki dorme! Não sobreviveu! |
| `s12.mp3` | 4,01 s | Hermes vence! O mais rápido de todos! Comenta a dupla! |

Voz `avocado_v2:MAI_03_pt_br`, `--speed 110`, pt-BR. Total 48,8 s.

## Licenças

- animeStudio — MIT © Dener Fernandes — https://github.com/denerFernandes/animeStudio
- Rhubarb Lip Sync — MIT (não usado; narração é voice-over muxada no ffmpeg)
- ffmpeg — LGPL/GPL (ferramenta de linha de comando)
- Referências de estilo: https://www.youtube.com/shorts/6E9mlVPZFv4 e
  https://www.youtube.com/shorts/ta1H1XU7pJA
