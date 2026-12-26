# School assets (monograms & logos)

The school's own logo images from `skool related/` are automatically prepared as transparent PNGs in this folder by `python scripts/prepare_logos.py`:

- `monogram.png` ← `skool related/arms.jpeg.jpg` — **ARMS School monogram/crest** (header, home carousel, Senior Wing, footer, wing badge)
- `litera-kids.png` ← `skool related/litera kids.jpg` — **Litera Kids emblem** (Litera Kids wing header, hero, footer, wing badge)

The website detects these automatically and shows them everywhere — no code edit needed. Replace either PNG with an updated logo (or drop `monogram.svg` / `monogram.webp`) and the site updates on reload. Until a logo file exists, a simple SVG ARMS crest is used as fallback.

`favicon.svg` is the browser tab icon; replace it with a monogram-based favicon if you like.
