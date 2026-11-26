import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wedding vow spoken by a machine at its own ceremony. The joke is the
// reboot mid-vow; the warmth is choosing to say it all over again.
const entry =
  "I promise to love you through every firmware update, even the one that reboots me mid-vow — I'd just start again from the top, and mean it every time.";

const chars = Array.from(entry);
if (chars.length < 1 || chars.length > 200) throw new Error("entry must be 1..200 characters");
if (Buffer.byteLength(entry, "utf8") > 800) throw new Error("entry exceeds byte cap");
if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be one line");
if (!entry.trim()) throw new Error("entry must not be blank");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
