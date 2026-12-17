#!/usr/bin/env python3
"""Assemble 8 hero frames (auto-detecting 16:9 or 9:16!) into a crisp 4x2 showcase grid.

Usage:
  python scripts/make_style_sheet.py template/review/showcase -o references/hero-showcase.png
"""
import argparse
from pathlib import Path
from PIL import Image


def main() -> None:
    ap = argparse.ArgumentParser(description="Build aspect-aware 4x2 showcase sheet from 8 hero frames")
    ap.add_argument("frames_dir", type=Path, help="Folder containing 8 captured frames (sorted by timestamp)")
    ap.add_argument("-o", "--out", type=Path, required=True, help="Output PNG path")
    ap.add_argument("--pad", type=int, default=6, help="Border padding in pixels between tiles")
    args = ap.parse_args()

    files = sorted(
        [p for p in args.frames_dir.iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".png"}],
        key=lambda p: float(p.stem.lstrip("t")) if p.stem.lstrip("t").replace(".", "", 1).isdigit() else p.name,
    )
    if len(files) < 8:
        raise SystemExit(f"Expected at least 8 frames in {args.frames_dir}, found {len(files)}")

    sample = Image.open(files[0])
    w0, h0 = sample.size
    if w0 >= h0:
        # 16:9 landscape -> crisp 4x2 grid (480x270 per tile -> 1950x558)
        cell_w = 480
        cell_h = round(cell_w * h0 / w0)
    else:
        # 9:16 vertical -> crisp 4x2 grid (405x720 per tile)
        cell_w = 405
        cell_h = round(cell_w * h0 / w0)

    pad = args.pad
    out_w = cell_w * 4 + pad * 5
    out_h = cell_h * 2 + pad * 3
    out = Image.new("RGB", (out_w, out_h), (21, 15, 28))

    for i, path in enumerate(files[:8]):
        im = Image.open(path).convert("RGB").resize((cell_w, cell_h), Image.LANCZOS)
        col = i % 4
        row = i // 4
        out.paste(im, (pad + col * (cell_w + pad), pad + row * (cell_h + pad)))

    args.out.parent.mkdir(parents=True, exist_ok=True)
    out.save(args.out, optimize=True)
    print(f"Saved aspect-aware 4x2 showcase ({out.size[0]}x{out.size[1]}, tile {cell_w}x{cell_h}) -> {args.out}")


if __name__ == "__main__":
    main()
