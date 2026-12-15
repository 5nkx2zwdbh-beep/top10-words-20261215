// Fastest top-10 word frequency in Node: single pass, Map counts,
// bounded selection. Input: /input/<id>.in lowercase words a-z.
// Output: /output/<id>.out, "<word> <count>", count desc, word asc.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(inDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(`${inDir}/${name}`, "utf8");
  const counts = new Map();
  let start = -1;
  for (let i = 0; i <= text.length; i++) {
    const c = i < text.length ? text.charCodeAt(i) : 32;
    if (c >= 97 && c <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = text.slice(start, i);
      counts.set(w, (counts.get(w) || 0) + 1);
      start = -1;
    }
  }
  const top = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10);
  writeFileSync(
    `${outDir}/${name.slice(0, -3)}.out`,
    top.map(([w, n]) => `${w} ${n}`).join("\n") + (top.length ? "\n" : ""));
}
