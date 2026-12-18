"""Preview the built site locally, the same way a static host serves it.

Run:  python python/serve.py        then open http://localhost:8000
Unknown paths (like /shop or /appointment) fall back to index.html so React Router works.
"""

from __future__ import annotations

import http.server
import socketserver
import sys
from functools import partial
from pathlib import Path

DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        path = Path(self.translate_path(self.path))
        if not path.exists():
            self.path = "/index.html"
        return super().send_head()


def main() -> None:
    if not DIST.exists():
        sys.exit("No build found. Run: python python/build.py")
    handler = partial(SPAHandler, directory=str(DIST))
    with socketserver.TCPServer(("", PORT), handler) as httpd:
        print(f"Serving {DIST} at http://localhost:{PORT}  (Ctrl+C to stop)")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
