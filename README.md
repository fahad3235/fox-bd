# Fox BD — খেঁকশিয়াল Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to the Bengal fox — খেঁকশিয়াল (*Vulpes bengalensis*) — the small sandy canid of Bangladesh's open fields, chars and Barind terraces.

**Live site:** https://fahad3235.github.io/fox-bd/

## Problem

A khēk shial at dusk is usually misnamed a jackal, a dog, or a "chicken thief" — and killed for it. In fact it is a protected, nationally Vulnerable species that eats field pests. This guide puts the black-tipped-tail check, the lookalikes, the 2024 Panchagarh diet study and the places it still survives into one offline page that works at the edge of a field with no signal.

## Features

- **Guide** — seven source-labelled fact cards: identity, typical size (1.8–3.6 kg), Vulnerable-in-Bangladesh status, the Panchagarh diet study (insects 19%, birds 18%, rodents 8%), den life, open-country habitat, and threats/protection.
- **Lookalikes** — five searchable cards (Bengal fox, golden jackal, free-ranging dog, small Indian civet, Indian grey mongoose) with English/বাংলা/scientific names, field marks, when/where, and typical-weight bars.
- **Places & threats** — ten searchable, filterable entries: Atwari/Panchagarh, the Barind, Jamuna–Padma chars, the Moulvibazar outlier, and six threats with a fix for each.
- **ID helper** — six-clue ranking (tail, ears, size, coat, time, place) with an honesty disclaimer, plus a weight size-check.
- **Diet explorer** — scale the Panchagarh feeding-clip shares to any clip count; the unidentified share is shown, not hidden.
- **Sighting log** — validated localStorage log (real dates, no future dates, general place required, count 1–50), totals, JSON export, strict JSON import, typed-`DELETE` erase. Ships empty; never record exact den locations.
- **Quiz** — eight bilingual questions with explanations and a persisted best score.
- **EN / বাংলা toggle** persisted across visits, with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Pure logic in `js/core.js` is shared between the browser and the Node test suite.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/fox-bd.git
cd fox-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 46 unit tests over js/core.js
node tests/smoke.mjs      # 36 headless-Chromium checks (18 @1280px + 18 @390px)
```

## Deployment

Static site — GitHub Pages from `main` / root. No environment variables, no secrets, no backend.

## Limitations

- Facts are a field-guide summary checked 2026-12-19 against the IUCN Red List of Bangladesh Vol. 2 (2015), the Panchagarh den study (*Ecology and Evolution*, 2025, via Prothom Alo) and Canid Specialist Group accounts; typical sizes are labelled typical and individual animals vary.
- The ID helper ranks possibilities; it is not a certain identification.
- The sighting log is private to one browser and is not a scientific record; report significant sightings to local wildlife authorities instead of publishing exact locations.

## Status

Factory run #682 (2026-12-19, 13:00 slot). Built, tested (46/46 unit + 36/36 smoke), published and verified live. Never approach, feed or keep a wild fox — it is protected under the Wildlife (Conservation and Security) Act, 2012.
