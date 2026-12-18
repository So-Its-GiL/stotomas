"""One command to build the whole static site.

Run:  python python/build.py
Does: 1) generates the dummy shop data (JSON)
      2) optimizes the photos (WebP)
      3) npm install + npm run build inside frontend/
Out:  frontend/dist/   <- upload this folder to Netlify, Vercel, Cloudflare Pages or GitHub Pages
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FRONTEND = ROOT / "frontend"
NPM = shutil.which("npm") or "npm"


def run(cmd: list[str], cwd: Path) -> None:
    print(f"\n> {' '.join(cmd)}")
    subprocess.run(cmd, cwd=cwd, check=True)


def main() -> None:
    run([sys.executable, str(ROOT / "python" / "generate_data.py")], ROOT)
    try:
        import PIL  # noqa: F401
        run([sys.executable, str(ROOT / "python" / "optimize_images.py")], ROOT)
    except ImportError:
        print("Pillow not installed, skipping image step (the images in frontend/public/img are already optimized).")
    if not (FRONTEND / "node_modules").exists():
        run([NPM, "install"], FRONTEND)
    run([NPM, "run", "build"], FRONTEND)
    # GitHub Pages serves 404.html for unknown paths: make it the app so routes work.
    dist = FRONTEND / "dist"
    shutil.copy(dist / "index.html", dist / "404.html")
    print(f"\nDone. Static site is in: {dist}")


if __name__ == "__main__":
    main()
