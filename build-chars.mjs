import { writeFileSync } from "node:fs";
import { cartoonCharacter } from "@anime-studio/kit";

// Enums validados em @anime-studio/kit 0.6.2 (dist/cartoon/look.d.ts):
// build: "baby"|"child"|"kid"|"teen"|"woman"|"man"|"big"|"elder"
// hair: "bowl"|"sidePart"|"afro"|"puffs"|"ponytail"|"long"|"perm"|"mullet"|
//   "buzz"|"bald"|"bun"|"braids"|"rollers"|"tuft"|"receding"|"slick"|"bob"|
//   "curtains"|"spiky"|"animeSpiky"|"animeShort"|"animeLong"|"animePonytail"|"animeTwintails"
// top: "tee"|"stripes"|"polo"|"shirt"|"tank"|"jersey"|"blouse"|"dress"|
//   "overalls"|"jacket"|"cardigan"|"blazer"
// bottom: "pants"|"shorts"|"bermuda"|"skirt"|"longSkirt"
// shoes: "sneakers"|"studded"|"canvas"|"flipflops"|"dress"|"heels"|"sandals"
// limbs: "thin"|"normal"|"thick"
const loki = cartoonCharacter({
  name: "Loki", build: "man", limbs: "thin", tall: 1.05, skin: "#e8b98a",
  hair: "slick", hairColor: "#14141c",
  jaw: "pointy", nose: "long",
  goatee: true, eyeColor: "#39d353",
  top: "jacket", topColor: "#1d5c2e", top2: "#111111",
  bottom: "pants", bottomColor: "#111111",
  shoes: "dress", shoeColor: "#1d5c2e",
  cape: "#1d5c2e",
});
const hermes = cartoonCharacter({
  name: "Hermes", build: "man", limbs: "normal", skin: "#e8b98a",
  hair: "curtains", hairColor: "#e8c84a",
  jaw: "round", nose: "round",
  top: "tank", topColor: "#f5f2ea",
  bottom: "bermuda", bottomColor: "#f5f2ea",
  shoes: "sandals", shoeColor: "#c9a227",
});

writeFileSync("loki.toon.json", JSON.stringify(loki, null, 2));
writeFileSync("hermes.toon.json", JSON.stringify(hermes, null, 2));
console.log("loki clips:", Object.keys(loki.clips).length, "hermes clips:", Object.keys(hermes.clips).length);
