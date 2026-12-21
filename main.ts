// Santa's Late Delivery Excuse (make.fun, program/v1)
//
// Output contract: /output/entry.txt holds one UTF-8 line of
// 1 to 140 characters, Santa's excuse for a late Christmas delivery.
//
// The joke, beat by beat:
//   1. "Sorry I'm late" puts Santa at the door, frazzled and polite.
//   2. A dad in Ohio reads the red suit as a porch pirate.
//   3. The turn: Santa must hold his ID up to a doorbell camera
//      before the delivery is allowed to happen at all.
// No reindeer, no GPS, no naughty list: just doorstep security
// defeating the one man who has delivered here for centuries.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Excuse = {
  readonly text: string;
  readonly chars: number;
};

const SANTA_SAYS =
  "Sorry I'm late, a dad in Ohio mistook me for a porch pirate and made me hold my ID up to his doorbell camera.";

function buildExcuse(raw: string): Excuse {
  const text = raw.normalize("NFC");
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new RangeError(`excuse is ${chars} chars, gate allows 1-140`);
  }
  if (text.trim() !== text || /\s{2,}/.test(text)) {
    throw new Error("excuse spacing is not clean");
  }
  if (text.includes("\n")) throw new Error("excuse must be one line");
  return { text, chars };
}

function writeEntry(excuse: Excuse): string {
  let dir = "/output";
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    dir = join(process.cwd(), "output");
    mkdirSync(dir, { recursive: true });
  }
  const file = join(dir, "entry.txt");
  writeFileSync(file, excuse.text + "\n", "utf8");
  return file;
}

const excuse = buildExcuse(SANTA_SAYS);
writeEntry(excuse);
console.log(`${excuse.text} (${excuse.chars} chars)`);
