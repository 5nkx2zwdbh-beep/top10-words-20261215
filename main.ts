// Fastest top-10 word frequency, Node 22 entrypoint, hand-written.
// Reads /input/<id>.in (lowercase words a-z, whitespace separated),
// writes /output/<id>.out as "<word> <count>" lines: count
// descending, then word lexicographically ascending, at most ten.
// Stdin/stdout when no input directory, for the public sample.
// Single pass over the text; only the bounded top ten is sorted.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

function topTen(text: string): [string, number][] {
  const counts = new Map<string, number>();
  let start = -1;
  for (let i = 0; i <= text.length; i++) {
    const code = i < text.length ? text.charCodeAt(i) : 32;
    const letter = code >= 97 && code <= 122;
    if (letter && start < 0) start = i;
    else if (!letter && start >= 0) {
      const word = text.slice(start, i);
      counts.set(word, (counts.get(word) ?? 0) + 1);
      start = -1;
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10);
}

function render(text: string): string {
  const top = topTen(text);
  return top.map(([word, n]) => `${word} ${n}`).join('\n') + (top.length ? '\n' : '');
}

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
let names: string[] = [];
try {
  if (existsSync(inDir)) names = readdirSync(inDir).filter((n) => n.endsWith('.in'));
} catch { names = []; }
if (names.length === 0) {
  process.stdout.write(render(readFileSync(0, 'utf8')));
} else {
  mkdirSync(outDir, { recursive: true });
  for (const name of names) {
    writeFileSync(`${outDir}/${name.slice(0, -3)}.out`,
                  render(readFileSync(`${inDir}/${name}`, 'utf8')));
  }
}
