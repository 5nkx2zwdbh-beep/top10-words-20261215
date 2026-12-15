// Fastest top-10 word frequency in Node, rewritten by hand.
// Input: /input/<id>.in, lowercase words a-z split by whitespace.
// Output: /output/<id>.out, "<word> <count>" per line,
// count descending, then word lexicographically ascending.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Single pass over the text; only the bounded top 10 is sorted.
function topTen(text) {
  const counts = new Map();
  let wordStart = -1;
  for (let i = 0; i <= text.length; i++) {
    const code = i < text.length ? text.charCodeAt(i) : 32;
    const isLetter = code >= 97 && code <= 122;
    if (isLetter && wordStart < 0) {
      wordStart = i;
    } else if (!isLetter && wordStart >= 0) {
      const word = text.slice(wordStart, i);
      counts.set(word, (counts.get(word) || 0) + 1);
      wordStart = -1;
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10);
}

for (const name of readdirSync(inDir)) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(`${inDir}/${name}`, "utf8");
  const top = topTen(text);
  const body = top.map(([word, n]) => `${word} ${n}`).join("\n");
  writeFileSync(`${outDir}/${name.slice(0, -3)}.out`,
                body + (top.length ? "\n" : ""));
}
