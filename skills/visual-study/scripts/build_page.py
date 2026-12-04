# /// script
# requires-python = ">=3.10"
# ///
"""Build one self-contained study page from a content file and the skill template.

Usage: uv run scripts/build_page.py <content.js> <output.html>

<content.js> sets `window.PAGE = {...}` (format in references/page-format.md). The script puts it
into assets/template.html, and inlines KaTeX (CSS with woff2 fonts as base64, and JS), so the
output opens offline from disk. Exit code 1 on a missing marker or file.
"""
import base64
import re
import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"
VENDOR = ASSETS / "vendor" / "katex"
CONTENT = "<!-- CONTENT -->"
MARKER = "<!-- KATEX -->"


def inline_css() -> str:
    css = (VENDOR / "katex.min.css").read_text(encoding="utf-8")

    def font(match: re.Match) -> str:
        name = match.group(1)
        data = base64.b64encode((VENDOR / "fonts" / f"{name}.woff2").read_bytes()).decode()
        return f'src:url(data:font/woff2;base64,{data}) format("woff2")'

    css, count = re.subn(r'src:url\(fonts/([\w-]+)\.woff2\) format\("woff2"\)[^;}]*', font, css)
    if count == 0:
        sys.exit("error: no @font-face src found in katex.min.css; KaTeX format changed")
    return css


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    content = src.read_text(encoding="utf-8")
    html = (ASSETS / "template.html").read_text(encoding="utf-8")
    for marker in (MARKER, CONTENT):
        if marker not in html:
            sys.exit(f"error: marker {marker} not found in assets/template.html")
    html = html.replace(CONTENT, f"<script>\n{content}\n</script>", 1)
    js = (VENDOR / "katex.min.js").read_text(encoding="utf-8")
    block = f"<style>{inline_css()}</style>\n<script>{js}</script>"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html.replace(MARKER, block, 1), encoding="utf-8")
    print(f"wrote {out} ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
