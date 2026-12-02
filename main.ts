import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, no trailing newline: the sealed gate counts 1-200 characters,
// so the file holds exactly the entry text and nothing else.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The battery's last words: a petty farewell, spoken straight to the owner
// who had all day to plug it in and chose to scroll instead.
const entry = "You had all day to charge me and you chose TikTok. Enjoy the dark — I'm done.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
