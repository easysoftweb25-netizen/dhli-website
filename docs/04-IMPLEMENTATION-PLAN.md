# DHLI implementation plan

Goal: deliver the static website specified in 02-BUILD-SPECIFICATION.md, after the source audit has been saved.

Architecture: separate generated HTML documents, one CSS file, one deferred browser script. Development scripts use only Node standard-library modules. No runtime dependencies.

## Tasks

- [x] Save source audit, specification, product context and design tokens before implementation.
- [x] Preserve source logo, favicon, hospital/surgery photographs and five verified doctor portraits; resize large assets and record provenance.
- [x] Implement shared header/footer and reusable static page templates in scripts/build.mjs; all content lives in generated HTML, with no client router.
- [x] Implement assets/css/styles.css for desktop, tablet and mobile, keyboard focus and reduced motion.
- [x] Implement assets/js/main.js for disclosure navigation, doctor name/department filtering, local-only planner validation and accessible state updates.
- [x] Populate all 13 specialties, five profiles, core hospital/patient information, packages, news and media source pathways.
- [x] Add scripts/check.mjs to assert unique titles/H1s, valid local href/src references, no remote load dependencies, image dimensions, form safety and CSS/JS budgets.
- [x] Add scripts/serve.mjs with safe path resolution, MIME types and real 404 status.
- [x] Run generation and integrity checks. In browser test wide/mobile rendering, filters with results/no results, menu/Escape, form validation/review and details expansion. Record evidence and any limitations.

Review focus: subdirectory relative links; empty search; mobile navigation and keyboard accessibility; past appointment dates in India; no accidental clinical-data submission or fake booking confirmation.
