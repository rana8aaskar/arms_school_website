# ARMS School · Litera Kids (Patna) — Smart Website

A modern, mobile-first website for **ARMS School / Litera Kids**, Near Phase 1, Behind Bandhan Bank, Ashiana Nagar Road, Ashiana Nagar, Patna – 800025, Bihar (Est. 2004 · CBSE · English Medium · Co-ed · Play Group to Class X).

## Two wings, two distinct vibes

The opening screen lets parents choose a wing. Each wing transforms the entire website — colours, typography, shapes, illustrations, programmes, notices and gallery:

| Wing | Vibe | Content |
| --- | --- | --- |
| **Litera Kids** (Play Group) | Warm, colourful, rounded & playful | Play Group, Nursery, Prep/KG, play-based day, early-years notes |
| **Senior Wing** (Classes I–X) | Refined navy, gold & classic academic | Foundation → Secondary, CBSE academics, labs, sports & arts |

Direct links: `index.html#litera-kids` and `index.html#senior-wing`. A switch in the header lets parents move between wings anytime, and `⊞` returns to the two-wing gateway.

## Smart features

- **Smart Class Finder** — enter a child's age to get a suggested class, wing and admission document checklist, with a one-tap enquiry shortcut.
- **WhatsApp Admission Enquiry** — validates the form and opens a pre-filled WhatsApp message to the school office (works with no backend or paid services).
- **Ask ARMS Assistant** — wing-aware helper answering questions about classes, timings, documents, facilities, photos and contact details.
- **Photo Gallery + Lightbox** — 111 real school photos, web-optimised from `skool related/`, with per-wing highlights and a full-school-photos browser.
- **Call / WhatsApp / Maps / Facebook / Instagram** quick actions throughout.
- SEO metadata, JSON-LD `School` structured data, accessible controls, reduced-motion support.

## Photos

The `skool related/` folder holds 111 original school photos. Run `python scripts/prepare_photos.py` to generate web-optimised copies in `images/library/` (111 photos ≈ 20 MB instead of 594 MB) and update `images/gallery.json`.

To decide which photos belong to **Litera Kids** vs the **Senior Wing**, open **`photos.html`** — a visual assigner where you click Play/Senior for each photo and download the finished `images/gallery.json`. See **[images/README.md](images/README.md)** for details.

## Run locally

No build step or dependencies — open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The repository includes `.nojekyll`, so it works directly with **GitHub Pages** (Settings → Pages → Deploy from branch `main` / root).

## Update school information

Most content lives in `js/data.js` (contact details, programmes, notices, FAQs, gallery filenames and class guide). Page structure is in `index.html` and styling in `css/styles.css`.

## Source of school details

Publicly listed information from Justdial, Facebook (`facebook.com/armsschool`), Instagram (`@armsschool23`), Magicpin, Feesback and school documents. Class hours and fee details should be confirmed with the school office before publishing.
