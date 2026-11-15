#!/usr/bin/env python3
"""Bundle slide HTML files into one self-contained file that plays them full-screen.

Usage:
    python bundle.py SLIDES_DIR --title "My carousel" --size 1080x1350 --out carousel.html

Slides are taken in name order (01.html, 02.html, ...). Each slide runs in its own sandboxed frame,
so their styles never clash. Arrows, space, swipe or a click move between slides; F toggles full screen.
Standard library only.
"""
import argparse
import html
import pathlib
import sys

PLAYER = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<style>
html,body{{margin:0;height:100%;background:#0b0b0c;overflow:hidden;font:13px system-ui,sans-serif}}
#stage{{position:absolute;left:50%;top:50%;width:{w}px;height:{h}px;transform-origin:0 0}}
.s{{position:absolute;inset:0;width:{w}px;height:{h}px;border:0;opacity:0;transition:opacity .35s ease;pointer-events:none;background:#fff}}
.s.on{{opacity:1}}
#n{{position:fixed;right:16px;bottom:12px;color:#ffffff99;user-select:none}}
</style></head>
<body><div id="stage">
{frames}
</div><div id="n"></div>
<script>
var f=[].slice.call(document.querySelectorAll('.s')),i=0,st=document.getElementById('stage'),n=document.getElementById('n'),x0=null;
function fit(){{var k=Math.min(innerWidth/{w},innerHeight/{h});st.style.transform='scale('+k+') translate(-50%,-50%)'}}
function go(d){{i=Math.max(0,Math.min(f.length-1,i+d));f.forEach(function(e,j){{e.classList.toggle('on',j===i)}});n.textContent=(i+1)+' / '+f.length}}
addEventListener('resize',fit);
addEventListener('keydown',function(e){{
  if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].indexOf(e.key)>=0)go(1);
  if(['ArrowLeft','ArrowUp','PageUp','Backspace'].indexOf(e.key)>=0)go(-1);
  if(e.key==='f'||e.key==='F'){{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}}
}});
addEventListener('touchstart',function(e){{x0=e.touches[0].clientX}},{{passive:true}});
addEventListener('touchend',function(e){{if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(dx<0?1:-1);x0=null}});
addEventListener('click',function(e){{go(e.clientX<innerWidth/3?-1:1)}});
fit();go(0);
</script></body></html>
"""


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slides", type=pathlib.Path, help="folder with one .html file per slide")
    parser.add_argument("--title", default="Slides")
    parser.add_argument("--size", default="1080x1350", help="frame size, WxH (1080x1350, 1080x1080, 1920x1080)")
    parser.add_argument("--out", type=pathlib.Path, default=pathlib.Path("slides.html"))
    args = parser.parse_args()

    try:
        w, h = (int(part) for part in args.size.lower().split("x"))
    except ValueError:
        print("--size must look like 1080x1350", file=sys.stderr)
        return 2

    files = sorted(p for p in args.slides.glob("*.html") if p.is_file())
    if not files:
        print(f"no .html files in {args.slides}", file=sys.stderr)
        return 1

    frames = "\n".join(
        f'<iframe class="s" sandbox="allow-scripts" title="{index + 1}" srcdoc="{html.escape(path.read_text(encoding="utf-8"), quote=True)}"></iframe>'
        for index, path in enumerate(files)
    )
    page = PLAYER.format(title=html.escape(args.title), w=w, h=h, frames=frames)
    args.out.write_text(page, encoding="utf-8")
    print(f"{args.out}: {len(files)} slides, {w}x{h}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
