"""Turn the monogram/logo images supplied in `skool related/` into clean
transparent PNGs in `assets/` for the website.

Inputs:
  skool related/arms.jpeg.jpg   -> assets/monogram.png      (ARMS School crest)
  skool related/litera kids.jpg -> assets/litera-kids.png   (Litera Kids emblem)

Re-run this script whenever the school provides updated logo images.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCES = [
    ("skool related/arms.jpeg.jpg", "assets/monogram.png"),
    ("skool related/litera kids.jpg", "assets/litera-kids.png"),
]


def make_transparent(src: Path, dst: Path, tolerance: int = 28) -> None:
    im = Image.open(src).convert("RGBA")
    data = []
    for r, g, b, _ in im.getdata():
        # Distance from pure white; keep coloured/dark marks, drop white paper.
        whiteness = min(r, g, b)
        alpha = 0 if whiteness >= 255 - tolerance else min(255, int((255 - whiteness - tolerance) / 40 * 255))
        data.append((r, g, b, alpha))
    im.putdata(data)
    bbox = im.getchannel("A").getbbox()
    if bbox:
        pad = 8
        left, top, right, bottom = bbox
        im = im.crop((max(0, left - pad), max(0, top - pad), min(im.width, right + pad), min(im.height, bottom + pad)))
    # Cap size for fast web delivery while staying crisp on retina screens.
    im.thumbnail((720, 720), Image.Resampling.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "PNG", optimize=True)
    print(f"{src} -> {dst} ({im.width}x{im.height})")


if __name__ == "__main__":
    for source, target in SOURCES:
        src_path, dst_path = ROOT / source, ROOT / target
        if src_path.exists():
            make_transparent(src_path, dst_path)
        else:
            print(f"Skipping missing {source}")
