"""Resize and convert the site photos to WebP so pages load fast on mobile data.

Run:  python python/optimize_images.py      (needs Pillow: pip install pillow)
In:   source-images/*      (original photos from the old PHP site)
Out:  frontend/public/img/*.webp  (+ 2 sizes for big photos)
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-images"
OUT = ROOT / "frontend" / "public" / "img"

# file stem -> widths to export (first one is the default file name)
SIZES = {
    "hero": [1400, 760],
    "banner": [1600, 800],
    "team": [1000, 600],
    "staff": [1200, 700],
    "nurse": [900, 500],
    "login": [1200, 700],
    "logo": [192],
}


def export(img: Image.Image, stem: str, width: int, suffix: str) -> Path:
    copy = img.copy()
    if copy.width > width:
        h = round(copy.height * width / copy.width)
        copy = copy.resize((width, h), Image.LANCZOS)
    path = OUT / f"{stem}{suffix}.webp"
    copy.save(path, "WEBP", quality=80, method=6)
    return path


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for src in sorted(SRC.iterdir()):
        stem = src.stem
        if stem not in SIZES:
            continue
        img = Image.open(src)
        img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
        for n, width in enumerate(SIZES[stem]):
            suffix = "" if n == 0 else f"-{width}"
            path = export(img, stem, width, suffix)
            print(f"{src.name} -> {path.name} ({path.stat().st_size // 1024} KB)")
    # favicon
    logo = Image.open(SRC / "logo.png").convert("RGBA")
    logo.thumbnail((64, 64), Image.LANCZOS)
    logo.save(OUT.parent / "favicon.png")


if __name__ == "__main__":
    main()
