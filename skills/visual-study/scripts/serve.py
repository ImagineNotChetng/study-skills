# /// script
# requires-python = ">=3.10"
# ///
"""Live mode server for study pages: serves a folder, logs learner signals, reloads pages.

Usage: uv run scripts/serve.py <study-dir> [--port 8765]

- Serves <study-dir> over http://127.0.0.1:<port>/ (pages open as /<page>.html).
- POST /event: the page sends JSON events. Each one is appended to <study-dir>/_live/events.jsonl.
- Prints one short line per event the agent should act on (stuck, almost, wrong answer), and one
  line when the server starts. Stdout is the agent's event stream (Claude Code Monitor tool, Codex
  background terminal); keep it quiet.
- GET /live: Server-Sent Events. When any .html in <study-dir> changes, sends "reload"; the page
  reloads and keeps its position.
Python standard library only.
"""
import argparse
import json
import sys
import threading
import time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ACT = {"signal", "wrong"}


def say(line: str) -> None:
    print(line, flush=True)


def html_mtimes(root: Path) -> dict:
    return {p: p.stat().st_mtime for p in root.glob("*.html")}


class Handler(SimpleHTTPRequestHandler):
    root: Path
    version = [0]

    def log_message(self, *args):  # keep stdout for events only
        pass

    def do_POST(self):
        if self.path != "/event":
            self.send_error(404)
            return
        size = int(self.headers.get("Content-Length", 0))
        try:
            ev = json.loads(self.rfile.read(size) or b"{}")
        except json.JSONDecodeError:
            self.send_error(400)
            return
        ev["received"] = time.strftime("%Y-%m-%dT%H:%M:%S")
        log = self.root / "_live" / "events.jsonl"
        log.parent.mkdir(exist_ok=True)
        with log.open("a", encoding="utf-8") as f:
            f.write(json.dumps(ev, ensure_ascii=False) + "\n")
        kind = ev.get("type")
        if kind == "answer" and not ev.get("ok"):
            kind = "wrong"
        if kind in ACT:
            level = {"stuck": "STUCK", "almost": "ALMOST", "huh": "HUH"}.get(ev.get("level"), kind.upper())
            step = f" step={ev['step']}" if ev.get("step") is not None else ""
            text = (ev.get("text") or "").replace("\n", " ")[:160]
            part = f" part=\"{ev['part'][:120]}\"" if ev.get("part") else ""
            say(f"{level} page={ev.get('page')} screen={ev.get('screen')}{step}{part} text=\"{text}\"")
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        if self.path != "/live":
            super().do_GET()
            return
        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        seen = self.version[0]
        try:
            while True:
                if self.version[0] != seen:
                    seen = self.version[0]
                    self.wfile.write(b"data: reload\n\n")
                else:
                    self.wfile.write(b": ping\n\n")
                self.wfile.flush()
                time.sleep(0.5)
        except (BrokenPipeError, ConnectionResetError):
            pass


def watch(root: Path) -> None:
    last = html_mtimes(root)
    while True:
        time.sleep(0.5)
        now = html_mtimes(root)
        if now != last:
            last = now
            Handler.version[0] += 1


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("dir")
    ap.add_argument("--port", type=int, default=8765)
    a = ap.parse_args()
    root = Path(a.dir).resolve()
    if not root.is_dir():
        sys.exit(f"error: {root} is not a folder")
    Handler.root = root
    server = ThreadingHTTPServer(("127.0.0.1", a.port), partial(Handler, directory=str(root)))
    threading.Thread(target=watch, args=(root,), daemon=True).start()
    say(f"READY http://127.0.0.1:{a.port}/ serving {root}")
    server.serve_forever()


if __name__ == "__main__":
    main()
