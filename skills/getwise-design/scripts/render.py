#!/usr/bin/env python3
"""Render slide HTML files to PNG pictures (and optionally one PDF) with Playwright's Chromium.

Usage:
    python render.py SLIDES_DIR --size 1080x1350 --out images [--pdf deck.pdf]

Needs `pip install playwright` and `playwright install chromium`. When they are missing it says so
and exits with code 3, so the caller can skip rendering.
"""
import argparse
import pathlib
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slides", type=pathlib.Path)
    parser.add_argument("--size", default="1080x1350")
    parser.add_argument("--out", type=pathlib.Path, default=pathlib.Path("images"))
    parser.add_argument("--pdf", type=pathlib.Path, help="also write all slides into one PDF")
    parser.add_argument("--wait", type=int, default=800, help="ms to wait for fonts before each shot")
    args = parser.parse_args()

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("playwright is not installed; skipping render", file=sys.stderr)
        return 3

    w, h = (int(part) for part in args.size.lower().split("x"))
    files = sorted(p for p in args.slides.glob("*.html") if p.is_file())
    if not files:
        print(f"no .html files in {args.slides}", file=sys.stderr)
        return 1

    args.out.mkdir(parents=True, exist_ok=True)
    shots = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(viewport={"width": w, "height": h})
            for path in files:
                page.goto(path.resolve().as_uri(), wait_until="load")
                page.wait_for_timeout(args.wait)
                shot = args.out / (path.stem + ".png")
                page.screenshot(path=str(shot), clip={"x": 0, "y": 0, "width": w, "height": h})
                shots.append(shot)
                print(shot)
            if args.pdf:
                pdf_page = browser.new_page()
                images = "".join(
                    f'<div style="width:{w}px;height:{h}px;page-break-after:always;background:url({s.resolve().as_uri()}) center/cover"></div>'
                    for s in shots
                )
                pdf_page.set_content(f"<html><body style='margin:0'>{images}</body></html>", wait_until="load")
                pdf_page.pdf(path=str(args.pdf), width=f"{w}px", height=f"{h}px", print_background=True)
                print(args.pdf)
            browser.close()
    except Exception as error:  # Chromium missing or blocked in this sandbox
        print(f"render unavailable: {error}", file=sys.stderr)
        return 3
    return 0


if __name__ == "__main__":
    sys.exit(main())
