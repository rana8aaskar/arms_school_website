# Photos — ARMS School, Patna

## Already included
The `skool related/` folder has 111 school photographs. Because the originals are ~600 MB (6000×4000), a web-ready set of optimised copies (~20 MB total, max 1280 px) has been generated in:

```
images/
├── library/            ← 111 optimised web photos (photo-001.jpg … photo-111.jpg)
├── gallery.json        ← which photos appear in each wing, captions & hero images
├── photo-index.json    ← maps every optimised photo back to its original file
├── playgroup/          ← optional: add new play-group photos here
├── senior/             ← optional: add new senior-wing photos here
└── README.md
```

## Add or replace photos
1. Put your new photos in `skool related/` (any subfolders), or directly in `images/playgroup/` / `images/senior/`.
2. Run `python scripts/prepare_photos.py` from the project root to regenerate optimised copies and `images/gallery.json`.
3. Commit and push.

Nothing is deleted from `skool related/`.

## Choose which wing shows which photo
Open **`photos.html`** in a browser: click **✿ Litera Kids** and/or **◆ Senior Wing** under each numbered photo, edit captions, then click **Download gallery.json** and replace `images/gallery.json` with the downloaded file.

Or edit `images/gallery.json` directly: move any `{ "file": "images/library/photo-XXX.jpg", "caption": "…" }` object between the `"play"` and `"senior"` arrays. Set `"heroes": { "play": "…", "senior": "…" }` to change the large hero photographs.

The `"all"` array powers the **Browse all school photos** button in either wing.

## Simple mode (without `gallery.json`)
If you prefer to drop a few files and let the website find them automatically, set `"play": null, "senior": null` in `images/gallery.json` and use these names:

- `images/playgroup/hero.jpg`, `play-1.jpg` … `play-7.jpg`, `1.jpg`
- `images/senior/hero.jpg`, `senior-1.jpg` … `senior-7.jpg`, `1.jpg`

Supported formats: `.jpg`, `.png`, `.webp`. Landscape images around **1280 × 960 px** under 300 KB load fastest on mobile data.
