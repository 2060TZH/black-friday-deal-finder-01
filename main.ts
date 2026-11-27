// DealCheck hand-in program (Node 22, standard library only).
//
// The entry is the static site in app/ — plain HTML, CSS and ES modules with
// no build step — plus the screenshots/ renders of it running. This program
// copies both into the grader's output directory and writes dossier.json,
// the summary the judge reads, using the kit's vendored library. The
// library file vendor/makefun-frontend.ts is the kit's copy, unchanged:
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (the grader sets /output itself and runs the program twice; both runs
// must write the same bytes, which they do — a plain copy plus a
// deterministic dossier.)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });

// Fail loudly, before copying anything, if the screenshots are missing or
// outside the gate's 3-to-4 range — a hand-in with no cover is not a hand-in.
const shotFiles = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f))
  : [];
if (shotFiles.length < 3 || shotFiles.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotFiles.length}`);
}
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// One line of proof on stdout so a local run shows the hand-in landed:
// the dossier's byte size and the count of screenshots copied.
const dossierBytes = statSync(join(out, "dossier.json")).size;
console.log(`DealCheck hand-in written to ${out} (dossier.json: ${dossierBytes} bytes, ${shotFiles.length} screenshots)`);
