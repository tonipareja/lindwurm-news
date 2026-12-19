"""Removes the background from miniature photos for the styled covers.

    pip install rembg
    python scripts/cutout.py public/images/warcrow-2027/rasha-aoric.webp [...]

Writes art/cutouts/<name>.webp (transparent background, trimmed). Then add
the cover to art/covers.json and run `npm run covers`. The first run
downloads the BiRefNet model (about 200 MB) to ~/.u2net or ~/.rembg.
"""
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

out_dir = Path(__file__).resolve().parent.parent / "art" / "cutouts"
out_dir.mkdir(parents=True, exist_ok=True)
session = new_session("birefnet-general-lite")

for arg in sys.argv[1:]:
    source = Path(arg)
    cutout = remove(Image.open(source).convert("RGBA"), session=session)
    box = cutout.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if box:
        cutout = cutout.crop(box)
    target = out_dir / f"{source.stem}.webp"
    cutout.save(target, quality=92, method=6)
    print(f"cutout: {target}")
