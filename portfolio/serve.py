"""Serve this portfolio from its own directory, regardless of terminal location."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import sys

root = Path(__file__).resolve().parent
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
handler = partial(SimpleHTTPRequestHandler, directory=str(root))
try:
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
except OSError as error:
    print(f"Could not start preview on port {port}: {error}", flush=True)
    print("Try another port: python serve.py 8002", flush=True)
    raise SystemExit(1)
print(f"Serving portfolio from {root}", flush=True)
print(f"Open http://localhost:{port}/", flush=True)
print("Press Ctrl+C to stop.", flush=True)
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
