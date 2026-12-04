"""Serve the multi-app dist folder with the same SPA route fallbacks as Vercel."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

DIST = Path(__file__).resolve().parent.parent / "dist"
APPS = {"tp1", "tp2", "tp3", "tp4", "tp5", "tp6", "tp7", "social", "portfolio"}


class WorkshopHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        route = urlsplit(self.path).path
        pieces = [part for part in route.split("/") if part]
        if pieces and pieces[0] in APPS:
            candidate = (DIST / route.lstrip("/")).resolve()
            if not candidate.is_relative_to(DIST) or not candidate.exists():
                self.path = f"/{pieces[0]}/index.html"
        return super().do_GET()


if __name__ == "__main__":
    handler = partial(WorkshopHandler, directory=str(DIST))
    with ThreadingHTTPServer(("127.0.0.1", 4173), handler) as server:
        print("Serving workshop dist with SPA fallbacks on port 4173", flush=True)
        server.serve_forever()
