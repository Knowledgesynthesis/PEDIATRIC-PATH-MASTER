# Pediatric Path Master

An interactive, evidence-based course in pediatric and perinatal pathology for residents and fellows.

**Live:** https://pediatric-path-master.vercel.app

- **18 modules** in four tracks — foundations, perinatal & neonatal, pediatric tumors, systems/genetics/integration — each with objectives, a must-know list, tables, entity cards, synthetic histology figures and numbered citations.
- **7 interactive tools** — SRBCT IHC solver, INPC neuroblastoma classifier, age × site differential, lung development explorer, chorioamnionitis stager, stillbirth time-since-death estimator, Hirschsprung biopsy simulator.
- **Practice** — 150+ board-style questions with explanations, 24 stepwise case unknowns, and spaced-repetition (Leitner) flashcards.
- **Search** (⌘K / `/`), glossary, reference library, light/dark/system themes, offline support (service worker), installable PWA.
- Progress is stored only in the browser (localStorage); nothing is sent anywhere.

Content is aligned with the WHO Classification of Tumours (5th edition; 2026 6th-edition soft tissue/bone and digestive volumes where they change practice), the Amsterdam placental consensus, INPC/INRG/COG neuroblastoma systems, the international pediatric liver tumor consensus and the primary studies cited inline. Figures are synthetic schematics drawn in code; no patient images or data are used.

## Development

```bash
npm install
npm run dev        # Vite dev server
npm test           # content-integrity and tool-logic tests (Vitest)
npm run build      # type-check + production build (also emits dist/sw.js)
npm run preview    # serve the production build
```

Requires Node 22 (`engines.node` pins it for Vercel).

## Project layout

```
src/
  content/
    registry.ts        module list, tracks, lazy loaders, legacy redirects
    modules/*.ts       one file per module, written with the DSL in dsl.ts
    references.ts      bibliography (PubMed title-search links unless a DOI is given)
    questions.ts       question bank        cases.ts      case unknowns
    flashcards.ts      flashcard deck       glossary.ts   glossary
  components/
    content/           block renderer, inline markup, callouts
    figures/           procedural H&E-style SVG figures (histo.tsx = drawing kit)
    tools/             interactive tools and their data/logic
    practice/          question card and per-module self-check
    layout/            app shell, sidebar, search dialog
  pages/               route components
  __tests__/           integrity tests (answers, citations, links/anchors, tool rules)
scripts/sw-template.js service worker template (versioned precache generated at build)
vercel.json            SPA rewrites and cache headers
```

## Writing content

Module files use a small DSL (`p`, `ul`, `table`, `pearl`, `pitfall`, `keyPoint`, `update`, `compare`, `entity`, `figure`, `tool`, `defs`, `section`). Every string supports inline markup:

- `**bold**`, `*italic*`
- internal links `[label](/module-id#section-id)` and external links
- citations `[@reference-key]` or `[@key1;key2]` — numbered automatically per page

`npm test` fails if a citation key, internal route/anchor, question answer index, case, or tool preset is invalid — run it after every content change.
