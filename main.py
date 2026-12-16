#!/usr/bin/env python3
"""Python mirror of the top-10 word sprint, hand-rewritten.

The graded entrypoint is main.mjs. This version keeps the same
contract for a Python runner: lowercase words split on whitespace,
output "<word> <count>" lines, count descending, then the word
itself ascending, at most ten lines, fewer when the vocabulary
is smaller than ten distinct words. Sample verified locally.
"""
import os
import sys
from collections import Counter
from pathlib import Path


def top_ten(text):
    counts = Counter(text.split())
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranked[:10]


def render(text):
    lines = [f"{word} {count}" for word, count in top_ten(text)]
    return "\n".join(lines) + ("\n" if lines else "")


def main():
    in_dir = Path(os.environ.get("MAKEFUN_INPUT_DIR", "/input"))
    out_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
    sources = sorted(in_dir.glob("*.in")) if in_dir.is_dir() else []
    if not sources:
        sys.stdout.write(render(sys.stdin.read()))
        return
    out_dir.mkdir(parents=True, exist_ok=True)
    for src in sources:
        target = out_dir / (src.stem + ".out")
        target.write_text(render(src.read_text(encoding="utf-8")),
                          encoding="utf-8")
    print("top ten written")


if __name__ == "__main__":
    main()
