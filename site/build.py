#!/usr/bin/env python3
"""Assemble index.html from shell/*.html + partials/*.html, and link css/*.css and js/*.js.

Run from anywhere:  python3 build.py
Order: files are sorted by name, so partials/02-hero.html comes before partials/03-why.html.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(p):
    return (ROOT / p).read_text(encoding="utf-8")


def main():
    css = "\n".join(
        f'  <link rel="stylesheet" href="css/{p.name}" />'
        for p in sorted((ROOT / "css").glob("*.css"))
    )
    js = "\n".join(
        f'  <script src="js/{p.name}" defer></script>'
        for p in sorted((ROOT / "js").glob("*.js"))
    )
    sections = "\n\n".join(p.read_text(encoding="utf-8") for p in sorted((ROOT / "partials").glob("*.html")))
    html = (
        read("shell/head.html").replace("{{CSS}}", css)
        + read("shell/nav.html")
        + "\n  <main id=\"main\">\n"
        + sections
        + "\n  </main>\n"
        + read("shell/footer.html").replace("{{JS}}", js)
    )
    (ROOT / "index.html").write_text(html, encoding="utf-8")
    print(f"index.html written ({len(html):,} bytes, {len(list((ROOT / 'partials').glob('*.html')))} partials)")


if __name__ == "__main__":
    main()
