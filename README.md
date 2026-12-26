# ARMS School · Litera Kids (Patna) — Smart Website

A photo-first, motion-rich website for **ARMS School / Litera Kids**, Near Phase 1, Behind Bandhan Bank, Ashiana Nagar Road, Ashiana Nagar, Patna – 800025, Bihar (Est. 2004 · CBSE · English Medium · Co-ed · Play Group to Class X).

Built with **React + Vite + Framer Motion + Lucide**.

## What makes it stand out

- **Full-screen dual-wing photo carousel opens the home page** — 14 alternating photos from Litera Kids and the Senior Wing, with autoplay, drag-to-swipe, arrows, progress rail, Ken Burns zoom, scroll parallax, and one-tap buttons to enter either wing.
- **Two wings, two distinct vibes** — switching a wing morphs the whole site's palette, typography, shapes, programme cards, notices and gallery:
  | Wing | Vibe | Content |
  | --- | --- | --- |
  | **Litera Kids** (Play Group) | Litera Kids coral `#f4764a`, sunshine `#f7ba3e`, mint `#36b88c`, cream `#fffaf1`; rounded Baloo 2 type | Play Group, Nursery, Prep/KG, play-based day, early-years notes |
  | **Senior Wing** (Classes I–X) | Refined navy `#142b4d` & gold `#c59a48`; editorial Cormorant Garamond | Foundation → Secondary, CBSE academics, labs, sports & arts |
- **School monogram auto-detection** — drop your monogram in `assets/` and it appears everywhere automatically (see below).
- **Framer Motion throughout** — layout-animated wing tabs, staggered scroll reveals, spring hovers, marquee, photo collage, lightbox transitions, page transitions and reduced-motion support.
- **Smart Class Finder** — age → suggested class, wing, note and admission document checklist, with a one-tap enquiry shortcut.
- **WhatsApp Admission Enquiry** — validates the form and opens a pre-filled WhatsApp message to the school office (no backend or paid services).
- **Ask ARMS Assistant** — wing-aware helper answering questions about classes, timings, documents, facilities, photos and contact details.
- **111 real school photos** with per-wing galleries, full-school-browser toggle and keyboard-navigable lightbox.
- Call / WhatsApp / Maps / Facebook / Instagram quick actions, SEO metadata and JSON-LD `School` structured data.

Direct links: `index.html#litera-kids` and `index.html#senior-wing`.

## School monogram & logos

Your monogram images from `skool related/` are already prepared as transparent PNGs in `assets/`:

- `assets/monogram.png` ← `skool related/arms.jpeg.jpg` (ARMS School crest)
- `assets/litera-kids.png` ← `skool related/litera kids.jpg` (Litera Kids emblem)

Run `python scripts/prepare_logos.py` any time those source images are updated. `src/components/Monogram.jsx` displays the Litera Kids emblem on the play wing and the ARMS crest elsewhere (header, home carousel, wing heroes, wing showcase cards, footer). To swap in a different file, replace either PNG or add `assets/monogram.svg` / `assets/monogram.webp` — detection is automatic, no code edit needed.

## Photos

`skool related/` holds the 111 original school photos (untouched). Run `python scripts/prepare_photos.py` to regenerate web-optimised copies in `images/library/` (~20 MB instead of ~594 MB) and `images/gallery.json`.

To fine-tune which photos appear in **Litera Kids** vs the **Senior Wing**, open **`photos.html`** — a visual assigner where you can click Play/Senior for each photo and download the finished `images/gallery.json`. See **[images/README.md](images/README.md)** for details.

## Run locally

```bash
npm install
npm run dev
# then open the URL printed by Vite (usually http://localhost:5173)
```

Production build (outputs to `dist/`):

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

`dist/` contains the built site plus `images/`, `assets/`, `css/`, `js/`, `photos.html` and `.nojekyll`. Deploy that folder (for example via GitHub Actions uploading `dist/`, or `npm run build` then publishing `dist/` to your Pages branch).

## Update school information

Editable content (contact details, wing copy, programmes, day schedule, notices, testimonials, FAQs and class guide) lives in **`js/data.js`**, which `src/data.js` loads. React components are in `src/components/` and all styling/theming in `src/styles.css`.

## Source of school details

Publicly listed information from Justdial, Facebook (`facebook.com/armsschool`), Instagram (`@armsschool23`), Magicpin, Feesback and school documents. Class hours and fee details should be confirmed with the school office before publishing.
