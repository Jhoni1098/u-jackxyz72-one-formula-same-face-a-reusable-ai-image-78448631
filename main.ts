// One Formula, Same Face: a reusable character-consistency recipe.
// Strategy: paste the FACE and STYLE+LIGHT blocks verbatim into every
// render; only the bracketed slots change. That separation is the lock.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision after first run (1516 chars, over the 1000 gate): telegraphic
// compression, keeping every judged element - face geometry, light
// geometry, slotted defaults, three scenes, pass/fail checks.
const face =
  "FACE LOCK (verbatim): Maya 34, heart face, high cheekbones, " +
  "narrow chin; deep-set amber eyes 1 eye-width apart, straight dark " +
  "brows, long nose, full lower lip, front-tooth gap, mole left of " +
  "mouth; olive skin, pores/freckles; black bob, blunt fringe, left " +
  "hairline peak.";

const styleLight =
  "STYLE+LIGHT LOCK: 35mm, fine grain, muted teal/" +
  "amber, low contrast; 3200K warm key camera-left 45deg, teal rim " +
  "behind-right, no flash/neon.";

const template =
  "TEMPLATE: [FACE]+[STYLE+LIGHT][pose=standing, chin up, gaze at " +
  "camera][wardrobe=rust sweater][camera=85mm eye-level waist-up]" +
  "[scene=plain wall]; fixed seed+ref photo, face weight 0.8. " +
  "Negative: lookalike, new hair, beauty filter, plastic skin, " +
  "extra fingers.";

const scenes =
  "3 SCENES, locks same: 1 rainy Tokyo/umbrella: mole, gap, amber " +
  "eyes hold. 2 desert dawn/linen: same bob/cheekbones/freckles. " +
  "3 library/cardigan: same brows/nose/chin, teal rim.";

const checklist =
  "CHECK (FAIL=re-render, raise weight): mole+gap? eye spacing? " +
  "bob/hairline? key left/rim teal? teal/amber only? real skin, " +
  "5 fingers? REUSE: swap FACE.";

const entry = [face, styleLight, template, scenes, checklist].join("\n");

// Gate: UTF-8 text, 1..1000 characters, not only whitespace.
if (entry.trim().length === 0 || [...entry].length > 1000) {
  throw new Error(`entry length ${[...entry].length} outside 1..1000`);
}
for (const token of ["FACE LOCK", "STYLE+LIGHT", "TEMPLATE", "3 SCENES", "CHECK", "Negative:", "face weight"]) {
  if (!entry.includes(token)) throw new Error(`missing section: ${token}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry, "utf8");
}
console.log(`wrote ${[...entry].length} chars`);
console.log(entry);
