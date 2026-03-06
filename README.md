# Bhedikhor–Ransin Iron Prospect — Brochure Website

A brochure-style Next.js site presenting the **Geological Report on Preliminary Follow-up Field Investigation of Bhedikhor–Ransin Iron Prospect**, Ransin–Kitteni VDC, Baglung District, Western Nepal.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the page as a digital brochure; you can screenshot full-page or individual sections for print/PDF.

## Contents

- Report title and submission details
- Background and prospecting license
- Location, accessibility, topography, climate, land use
- General geology and iron ore mineralization
- Present field investigation and old workings
- Grade classification (Low / Medium / Good / High)
- Annex tables: previous samples (Annex-I), previous workers (Annex-II), channel samples (Annex-III)
- Probable geological reserve and conclusions

## Optional: add report figures

To show maps and field photos, copy your report images into `public/` (e.g. `public/fig1-location.png`) and add `<Image>` components in `src/app/page.tsx` pointing to `/fig1-location.png`.
