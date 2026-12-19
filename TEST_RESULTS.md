# Test results — fox-bd (factory run #682, 2026-12-19)

- Unit: `node tests/run-tests.js` — **46/46 passed** (facts/compare/places/quiz shape, diet sums + counts, search EN/BN/scientific, ID ranking, size classes, date + sighting + import validation, Bengali digits).
- Smoke: `node tests/smoke.mjs` — **36/36 passed** (18 @1280px + 18 @390px, headless Chromium via raw CDP, `file://`): title, 7 tabs, 7 fact cards, no horizontal overflow, 5 lookalikes, jackal search = 1, 10 places, Panchagarh search = 1, ID helper ranks Bengal fox first, size check, diet 19% insects, empty-place sighting rejected, sighting added, 32 quiz options, quiz 8/8, বাংলা toggle, 0 page errors, 0 http(s) network requests.
- Repairs: none needed.
