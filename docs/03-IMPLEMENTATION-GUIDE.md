# Implementation and maintenance guide

Delivered 25 November 2026. Read 01-SOURCE-AUDIT.md for the source evidence and 02-BUILD-SPECIFICATION.md for the specification saved before implementation.

## Patient experience update: 3 December 2026

The existing visual design is retained. Shared interactions now provide tolerant doctor search, persistent directory filters, contextual appointment planning, compatible doctor choices, inline field errors, editable request reviews, and accurate WhatsApp instructions with a fallback link. Phone navigation scrolls vertically within the available screen and returns focus on keyboard dismissal. Section destinations clear the sticky header, and floating contact controls are hidden on the appointment/contact pages so they do not cover fields.

Appointment links accept `?doctor=<doctor-slug>` or `?speciality=<specialty-slug>` before `#appointment-planner`. Slugs must match the existing content. A valid doctor selects that doctor's specialty even if a conflicting specialty was supplied. Unknown values are ignored. Specialties with no listed profile keep the doctor preference disabled and offer help from the hospital. The directory's `q` and `dept` parameters preserve only its search state; patient form values never enter site URLs or browser storage.

Domestic booking cards accept a 10-digit Indian mobile with an optional `+91`, `91`, or `0` prefix and formatting spaces. International booking cards and the contact/appointment planners accept 7-15 phone digits with optional leading `+`, spaces, parentheses and hyphens. Dates use the hospital's India calendar, including a fresh minimum date on submission. Review text is created with text nodes, and WhatsApp message content is URL-encoded. Editing a field invalidates the previous review or handoff link.

Run the preview in one terminal:

```powershell
node scripts/serve.mjs
```

Then run the integrity checks and browser regressions in another:

```powershell
node scripts/check.mjs
node scripts/check-ux.mjs "C:\path\to\browser-tools\package.json"
```

The second argument is the package.json of an **existing installation containing Playwright**. This session reused the installed browser-driver tooling; no package or runtime dependency was added to the site. Run `node scripts/build.mjs` before checks after editing shared templates. To capture the unchanged baseline before a later pass, append `--baseline` to the browser-check command. Screenshots are written to ignored `.tmp/ux/`.

The static checks cover all 61 HTML files, query-bearing local links, unique IDs, image metadata, local-only patient forms and asset budgets. Current budgets are CSS below 56 KiB and browser JavaScript below 11,000 bytes. The reference-style hover disclosure extension adds a small amount of event handling to the previous 10,000-byte budget; no library or additional runtime script was added. The browser checks cover all five doctor-to-planner routes, tolerant search and return navigation, unknown/conflicting context, field errors and name correction, safe editable reviews, blocked popups, past dates and midnight in India, international contact formats, small-screen menu reachability, touch navigation and JavaScript-disabled contact paths. No WhatsApp message is sent by these tests.

Motion is limited to menu/disclosure/request feedback and the existing counters. Reduced motion is respected. The normal/reduced capture evidence under `.tmp/ux/motion/` uses paused animation keyframes in touch-emulated Chromium to inspect states; it is not a frame-rate measurement. Earlier delivery measurements below are historical and are superseded by this update's verification report.

## What was built

60 generated HTML pages plus a custom 404 page. The site includes a homepage, all 13 specialties, five doctor profiles, two doctor-directory entry points, seven health packages, hospital and management information, patient guidance, international services, appointment/contact planners, eight hospital-service detail pages, news introductions and source media archive pathways.

The page list is `scripts/page-manifest.json`. Existing source directory names are retained where practical, including `cardiology-2`, `dental-1`, `internationl-patient` and `rtcl_listing` for compatibility.

## Languages, tools and dependencies

| Item | Purpose | Needed by visitors? |
| --- | --- | --- |
| HTML5 | Full page content, links, metadata, landmarks, forms, native disclosures | Yes |
| CSS | Layout, responsive breakpoints, design tokens, focus and reduced motion | Yes |
| Vanilla JavaScript | Menu and specialty tabs, doctor filters, local planner review | Optional enhancement |
| Node.js standard library | Generate files, validate references and serve locally | No |
| Browser tools | Inspect original source; verify the implementation | No |
| FFmpeg | Resize/re-encode source images to WebP during authoring | No |
| Impeccable detector | Supplement visual review with design warnings | No |

No npm packages, framework, bundler, jQuery, carousel library, icon font, hosted font, analytics, cookies or client storage. Small SVG icons are authored inline with a consistent stroke; they do not require a library. No AI-generated replacement portraits or medical imagery were used.

## Files and architecture

- `index.html` and each `<route>/index.html` are real standalone documents. Page text and navigation are available before JavaScript executes.
- `assets/css/styles.css` contains shared styles and tokens. It is compact but grouped by component and viewport.
- `assets/js/main.js` is loaded with `defer`. It sets up mobile navigation, native disclosure coordination, filters and planner validation.
- `scripts/content.mjs` holds department, doctor, package, news and service content.
- `scripts/build.mjs` contains page templates, shared shell and longer page copy. Run it after changing content or layout.
- `scripts/check.mjs` validates generated files and asset budgets.
- `scripts/image-context.mjs` maps department, package, article and banner contexts to local images. `scripts/image-manifest.json` records each new image's original DHLI URL, alt text, dimensions and smaller variant.
- `scripts/prepare-images.mjs` is authoring-only: it uses FFmpeg/FFprobe and the browser-export inventory in `scripts/image-import.json` to prepare WebP files. Already-prepared images ship with the site; rebuilding HTML does not require this tooling or the temporary export directories.
- `scripts/serve.mjs` is a development preview, bound to 127.0.0.1. It blocks scripts/docs/dotfiles and serves a 404 response for missing pages.

All normal page and asset references are relative and work with `index.html` opened directly or static hosting under a directory. The development server adds a root base to fallback 404 responses so nested missing URLs retain styles and navigation. Configure the equivalent 404 behavior for your host or subdirectory deployment.

## Design and responsive behavior

The source logo, red appointment accent and blue hospital palette are retained. A static consultation photograph replaces automatic slides. The homepage specialty explorer offers heart, lung, cancer and surgery panels; photo-led grids expose departments and packages. Expandable package details and FAQs use native `details` / `summary` elements. On phones, a fixed bar provides doctor search, appointment planning and the emergency number, with reserved bottom space and safe-area padding.

The shared page uses a maximum 1240px container, white/pale-blue section rhythm and system sans-serif fonts. Main navigation collapses at 1280px. Grids adapt at 760px and 540px. Forms become single-column on phones. Informative images have alt text and dimensions; below-fold assets are lazy-loaded. Focus is visible and reduced-motion preferences disable transitions and smooth scrolling.

The final responsive breakpoints differ slightly from the initial specification: navigation collapses earlier to accommodate readable text. After the reference-inspired image and care-navigation enhancement, CSS is approximately 33.7 KB uncompressed rather than the initial 25 KB target; it remains one shared resource, with no CSS framework or font downloads. The integrity check caps CSS at 40 KiB and browser JavaScript at 10,000 bytes.

## Asset provenance

Assets were observed on the live source website and exported using browser page-asset tools, then copied locally. All source branding and image rights remain with their respective owners. Deployment/use requires appropriate rights from the hospital; no new license is asserted by this recreation.

| Local asset | Original source asset |
| --- | --- |
| `logo.webp` | `/wp-content/uploads/2025/11/logo.png`, optimized source variant |
| `favicon.png` | `/wp-content/uploads/2025/11/cropped-dHLI-logo-ezgif.com-resize-32x32.png` |
| `hospital.webp` | `/wp-content/uploads/2025/08/F3.jpg`, doctor/stethoscope stock-style photograph used by DHLI |
| `building.webp` | `/wp-content/uploads/2026/06/1762.png`, exterior rendering shown by DHLI |
| `surgery.webp` | `/wp-content/uploads/2026/07/sur.jpg`, clinical-care source image |
| `kamal-sethi.webp` | `/wp-content/uploads/classified-listing/2025/09/images-480.jpg`, optimized variant |
| `kabir-sethi.webp` | `/wp-content/uploads/classified-listing/2025/09/pi_image1_40-ezgif.com-resize-480.jpg`, optimized variant |
| `anshu-priya.webp` | `/wp-content/uploads/classified-listing/2025/09/pi_image1_44-ezgif.com-resize.jpg`, re-encoded at 480px |
| `ashok-gupta.webp` | `/wp-content/uploads/classified-listing/2025/09/pi_image1_43-ezgif.com-resize-480.jpg`, optimized variant |
| `vinod-mittal.webp` | `/wp-content/uploads/classified-listing/2025/09/Mit-ezgif.com-resize-480.jpg`, optimized variant |

Original optimized variants use the prefix `https://dhli.in/wp-content/uploads/al_opt_content/IMAGE/dhli.in` and `.bv.webp` suffixes. Unreferenced `*-source.webp` and smaller variants are authoring assets and are not requested by the website.

The later enhancement adds 18 contextual source images plus smaller variants, totaling 488.0 KiB across the entire new set. Their complete original URLs and descriptions are in `scripts/image-manifest.json`; placements and reference-site evidence are in `05-REFERENCE-REVIEW-AND-IMAGE-PLAN.md`. Banner images are limited to 960px wide, with 480px card alternatives where appropriate. New main files are below 100 KB each and card variants below 30 KB each. Responsive `srcset`/`sizes` selects a suitable file, and below-fold images are lazy-loaded. No photographs were copied from Balaji or Venkateshwar. Illustrative consultation subjects are not identified as DHLI employees; the five source doctor portraits remain unchanged.

## Interactions and data handling

The mobile toggle updates `aria-expanded`. Native dropdowns remain usable without JavaScript. Escape first closes an open submenu and returns focus to its summary, then closes the main mobile menu. Clicking outside the header closes it.

Doctor search combines a case-insensitive name query and department selection. It updates a live result count, supports a clear action and shows a no-results state. All five doctors remain in static HTML.

The specialty explorer progressively adds tab/tabpanel semantics, selection state and a single tab stop. Left/right arrows wrap, Home and End select the first/last panel, and clicks select directly. With JavaScript disabled, the tab controls remain hidden and all four content panels remain in the document.

Appointment and enquiry forms are local preparation tools, visibly labeled as such. Submit buttons enable only after JavaScript attaches. The forms use `method="dialog"` and the script prevents default submission. Values have no query-string field names. Native constraints and additional validation reject blank names, malformed phone numbers and past appointment dates. The minimum date is calculated for Asia/Kolkata rather than the visitor’s time zone. Review text is constructed with `textContent`, and changing inputs hides stale review details.

There is no network submission, browser storage, file upload or booking confirmation. Actual contact actions are `tel:`, `mailto:` and an explicit external Maps link. The source’s medical report upload is replaced by instructions to obtain secure sharing guidance from the hospital.

## Running and editing

No installation is needed. Open root `index.html`, or run `node scripts/serve.mjs` and visit `http://127.0.0.1:4173/`. In this environment the preview server needed to run outside the execution sandbox for the in-app browser to connect; no firewall settings were changed.

For shared changes, edit the `.mjs` source and run `node scripts/build.mjs`, followed by `node scripts/check.mjs`. Styling and browser JavaScript can be edited directly. Do not rerun the generator after hand-editing HTML unless you also update the corresponding source template.

For deployment, upload the generated HTML route folders, `404.html` and `assets` to a normal static host. Node is not needed in production. Exclude development scripts, documentation, authoring originals and QA artifacts if desired. Enable HTTPS and compression. Configure cache headers on your host; the development server intentionally uses `no-cache`.

## Validation record

- Static check passed for 61 manifest-listed HTML files, 4,116 local references, unique titles, one H1, main landmarks, descriptions, image metadata and local-only forms. Responsive image candidates are also checked for existing files.
- All 13 specialty pages and five doctor profiles are asserted by the content check.
- Browser script passed Node syntax validation.
- After the enhancement, browser-tested eight representative routes at widths 360, 390, 768 and 1440: no horizontal page overflow and no completed broken image loads in those 32 observations. Routes: home, specialties, packages, cardiology, oncology, patient guide, appointment planner and photo gallery.
- Doctor filtering: “Sethi” produced two results; adding Pulmonology produced no results; clearing and choosing Pulmonology produced Dr. Anshu Priya.
- Mobile menu opened; specialty submenu was usable; Escape closed the submenu and then the main menu.
- Appointment planner rejected blank input and a date in 2020. A valid local test review showed the explicit “Nothing has been sent. No appointment has been booked.” message, with no URL parameters.
- Source website audit and screenshots were performed with browser tools; live hospital forms were never submitted.

Final checks: package investigations and international FAQs expand correctly. The contact planner rejects an invalid phone entry and renders text containing HTML-like characters as plain text. A nested missing URL displays the styled custom error page with valid home/asset URLs. No console errors were returned during the tested doctor/filter and planner interactions. Mobile homepage screenshots were reviewed through the speciality and doctor sections.

HTTP checks from the host confirmed 200 for `/` and `/cardiology-2/`, 404 for a nested missing URL, and 404 for `/scripts/content.mjs` (development sources are not exposed by the preview server).

Final uncompressed sizes after the enhancement: CSS 34,547 bytes; browser JavaScript 6,366 bytes; homepage HTML 27,932 bytes. Computed gzip sizes: CSS 7,607 bytes; JavaScript 1,978 bytes; homepage HTML 6,169 bytes. These are compression measurements, not transfer measurements—the static host must enable compression. The development server is not a production performance benchmark.

Additional enhancement checks passed: four specialty panels and their target IDs, 13 department photos, seven package photos, responsive asset budgets, pointer selection and Arrow/Home/End/wrap keyboard controls, department FAQ anchor navigation, mobile appointment and doctor links, and the existing local planner review. Rechecked doctor search (two Sethi results, zero with Pulmonology, five after clearing). Console-error output was empty during the tested pages/interactions. The Impeccable detector reported seven padding warnings on section/wrapper elements; visual review and the inner container/section spacing confirmed the content is inset, so these were retained as wrapper-level false positives rather than adding duplicate padding.

These checks are local development evidence, not production Lighthouse scores or a clinical/content certification. JavaScript-disabled behavior was reviewed in the generated markup; a separate disabled-JavaScript browser session was not run. Firefox, Safari, real-device and assistive-technology testing were not run.

## Scope and limitations

### Management-card reference update

The key-management page now uses the seven portrait-and-message rows supplied in the user's screenshots: a bordered portrait column, pale-blue backgrounds, red role headings and blue names. The rows span the content width; below 540px they stack portrait above message. `scripts/content.mjs` contains the seven names, roles, image filenames and supplied messages. The original public portraits were obtained from the DHLI key-management page and re-encoded as local WebP files without cropping; their URLs, descriptions and dimensions are recorded in `scripts/image-manifest.json`. The image preparation script preserves these additional manifest entries when regenerating the earlier image batch. No new browser JavaScript is needed for these cards.

After this update the site integrity check passed for 61 HTML files and 4,121 local references. Shared CSS is 35.2 KiB, browser JS remains 6.2 KiB, and the contextual image manifest now covers 25 primary images plus variants totaling 608.5 KiB. The earlier 18-image enhancement figures above are the previous delivery's measurements. Management markup and asset checks passed; a new rendered browser check could not be performed because the browser connection was unavailable. The responsive rules were inspected in source, but phone and desktop screenshots for this specific update remain unverified.

This is a static reconstruction with condensed source copy, not a migration of the CMS or its backend. Article detail pages introduce the original reading and link to the full original article. Video, KMY, press and complete photo archives remain source-linked. The local photo gallery contains selected source imagery. Full archive filters/load-more behaviors are therefore not reproduced.

No real booking, email delivery, medical report submission, payment, newsletter subscription, translation service or patient portal is included. A production backend would require secure server handling and a real integration. Prices, doctor schedules, insurance panels and accreditation validity should be checked with DHLI before publication. Contradictory source counters and unfinished ambulance guarantees were deliberately omitted.
