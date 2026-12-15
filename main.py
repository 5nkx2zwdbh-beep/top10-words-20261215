#!/usr/bin/env python3
"""Fallback runner: same top-10 contract if main.mjs is not used."""
import os
from collections import Counter
from pathlib import Path

in_dir = Path(os.environ.get("MAKEFUN_INPUT_DIR", "/input"))
out_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output"))
out_dir.mkdir(parents=True, exist_ok=True)
for src in sorted(in_dir.glob("*.in")) if in_dir.is_dir() else []:
    counts = Counter(src.read_text(encoding="utf-8").split())
    top = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:10]
    (out_dir / (src.stem + ".out")).write_text(
        "".join(f"{w} {n}\n" for w, n in top), encoding="utf-8")
print("top10 ready")
# Revised: tie-break is lexicographic ascending.
