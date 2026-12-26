# Photos folder — ARMS School, Patna

Drop your school photos into the folder for the right wing. **No code changes needed** — the website looks for these files automatically and shows them in the Gallery (and the hero image, if present).

```
images/
├── playgroup/      ← Litera Kids (Play Group, Nursery, Prep)
│   ├── hero.jpg    (optional: large hero photo)
│   ├── play-1.jpg … play-7.jpg
│   └── 1.jpg  (also picked up)
├── senior/         ← Senior Wing (Classes I – X)
│   ├── hero.jpg    (optional: large hero photo)
│   ├── senior-1.jpg … senior-7.jpg
│   └── 1.jpg  (also picked up)
└── gallery.json    (optional: custom filenames + captions)
```

## Supported formats
`.jpg`, `.jpeg`, `.png`, `.webp` — lowercase names work best on GitHub Pages.

## Tips
- Landscape photos around **1200 × 900 px** look best; keep each file under ~500 KB for fast loading on mobile data.
- The `hero` photo is shown at the top of each wing. If it is missing, the site displays a custom illustration instead — so nothing ever looks broken.
- Until you add photos, the gallery shows friendly placeholder tiles with the folder name as a reminder. Once 3+ real photos are found for a wing, the reminder disappears automatically.

## Custom filenames & captions (optional)
Edit the included `images/gallery.json` like this (set both `play` and `senior` to your arrays):

```json
{
  "play": [
    { "file": "images/playgroup/summer-carnival.jpg", "caption": "Summer Carnival 2026" },
    { "file": "images/playgroup/art-room.jpg", "caption": "Little artists at work" }
  ],
  "senior": [
    { "file": "images/senior/annual-day.jpg", "caption": "Annual Function" },
    { "file": "images/senior/science-lab.jpg", "caption": "Science Lab" }
  ]
}
```

When `gallery.json` exists, it replaces the default filename list for that wing. Keep the `hero.jpg` in the same folder if you want it in the hero.
