// One Packet, One Genius Upgrade
// Prints the single sentence this entry stakes everything on:
// an emulsion trick that turns packet broth into something
// a ramen counter would happily charge for.

import * as fs from "node:fs";
import * as path from "node:path";

// The bowl in one breath: whisk, ladle, silk.
const bowlUpgrade: string =
  "Whisk a spoon of Kewpie mayo and an egg yolk with the seasoning packet, then ladle in the noodle water: the broth goes glossy and opaque, clinging to every strand like tonkotsu.";

function pickDestination(): string {
  // Prefer the grader's /output; fall back to a local folder
  // when running on a machine where /output is not ours to use.
  const preferred = "/output";
  try {
    fs.mkdirSync(preferred, { recursive: true });
    fs.accessSync(preferred, fs.constants.W_OK);
    return path.join(preferred, "entry.txt");
  } catch {
    const local = path.join(process.cwd(), "output");
    fs.mkdirSync(local, { recursive: true });
    return path.join(local, "entry.txt");
  }
}

function serve(): void {
  const target = pickDestination();
  fs.writeFileSync(target, bowlUpgrade + "\n", "utf8");
  console.log(`wrote ${bowlUpgrade.length} characters to ${target}`);
}

serve();
