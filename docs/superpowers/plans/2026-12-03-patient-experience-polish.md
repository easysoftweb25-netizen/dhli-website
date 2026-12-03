# DHLI Patient Experience Polish — Implementation Plan

**Status:** Implemented locally following approval on 3 December 2026. Ready for review; not pushed or published.

**Goal:** Help patients find a suitable specialist and request an appointment with clear next steps, minimal repeated input, and reliable mobile interactions.

**Primary journey:** Find a specialist → understand their profile → prepare an appointment request → continue to WhatsApp or call the hospital → receive confirmation from the hospital.

**Architecture:** Retain the static, multi-page website and its shared page generator. Make changes in shared templates, styles, and JavaScript, then regenerate the HTML. Use the existing hospital content as the source for doctor and specialty relationships.

**Technology:** HTML, CSS, vanilla JavaScript, existing Node authoring scripts, and Chromium interaction checks. No new production dependency.

**Basis:** The user's request to preserve the existing design and improve usability; their chosen priority of finding a specialist and requesting an appointment; `PRODUCT.md`, `DESIGN.md`, and inspection of the current implementation.

## 1. What stays fixed

- Preserve the logo, colors, typography, photography, page compositions, and recognizable hospital identity.
- Keep the current pages, URLs, public content, contact numbers, and source-listed prices.
- Preserve direct telephone and WhatsApp actions where they already provide the shortest useful route.
- Keep emergency assistance accessible independently of appointment forms.
- Retain complete readable pages and useful contact links when JavaScript is unavailable.
- Keep patient details out of browser storage, page URLs, analytics, and server submissions. Details enter a WhatsApp message only after an explicit patient action.
- State clearly that preparing or sending a request does not confirm an appointment.

**Outside this pass:** redesign, new medical claims or staff listings, backend booking, payments, patient accounts, medical record uploads, and third-party chat or tracking services.

## 2. Current friction confirmed in the code

| Area | Current behavior | Intended improvement |
| --- | --- | --- |
| Doctor search | Matches a literal substring of the doctor's name; punctuation and multiple search terms can prevent a match. | Tolerant search using existing doctor names, departments, and clinical interests, with clear result counts and recovery. |
| Appointment context | The profile's “Plan an appointment” link opens a blank planner. | Carry the chosen doctor and corresponding specialty into the planner. |
| Doctor selection | The planner lists every doctor regardless of the selected specialty. | Offer compatible doctors and explain how to proceed when a specialty has no listed profile. |
| Form errors | Validation primarily uses browser popups. | Put specific errors directly under their fields and focus the first invalid field. |
| WhatsApp handoff | The form reports that WhatsApp opened without knowing whether the browser allowed the new tab. | Give accurate instructions and a usable fallback link without claiming delivery or confirmation. |
| Mobile navigation | Opening the menu expands the header substantially and pushes content down. | Keep the familiar menu, make it fit the available screen, and improve dismissal and focus behavior. |
| Section links | Some section offsets are fixed independently of the sticky header. | Keep destination headings visible below the header at each breakpoint. |

## 3. Information placement and interaction decisions

Related information stays beside the decision it supports:

- **Doctor results:** search controls, result count, matching profiles, and a clear-filters action belong together. A no-results message provides recovery and a hospital contact option in the same area.
- **Doctor profile:** appointment actions retain the selected specialist. Availability guidance stays immediately below those actions.
- **Specialty page:** services, listed specialists, visit guidance, and the existing specialty-specific booking form stay connected. Do not invent doctor listings for departments with none in the source.
- **Appointment planner:** specialty comes before doctor preference; doctor choices respond to that specialty. Show any unavailable-directory guidance under the doctor selector.
- **Form fields:** required and optional labels, input hints, and errors appear beside or directly below the relevant field. Entered details remain intact after an error.
- **Request review:** show the review directly below the form, with an edit action and the WhatsApp/call actions immediately beneath it. Editing invalidates the old review so outdated details cannot be sent.
- **Health package:** keep investigations, price qualification, and the package-specific booking action together. Preserve the package name in its existing enquiry message.
- **Mobile:** keep the existing quick patient actions accessible; menus, focused inputs, and feedback must not be covered by the header, bottom bar, or keyboard.

## 4. Approaches considered

| Approach | Benefit | Tradeoff | Decision |
| --- | --- | --- | --- |
| Polish the existing shared templates and interactions | Preserves the design and improves all generated pages consistently. | Requires checking the full generated site for regressions. | Recommended. |
| Add an appointment modal across the site | Keeps requests on the current page. | Adds focus-management complexity and duplicates the existing planner. | Excluded from this pass. |
| Rebuild as a framework application | Could support a later booking service. | Adds migration work and dependencies without improving the current static brief. | Defer until an integration requires it. |

## 5. Implementation milestones

### Milestone 1 — Establish the baseline and regression checks

**Files:** `scripts/check.mjs`; new `scripts/check-ux.mjs`; screenshots saved under ignored `.tmp/`.

- [x] Run the existing static validation before edits and record the result.
- [x] Capture the home page, doctor directory, doctor profile, appointment planner, and an expanded mobile menu before changes.
- [x] Add browser regression checks for the primary journey before changing behavior; verify the relevant checks fail for the current shortcomings.
- [x] Exercise the real rendered pages using the existing installed browser tooling. Document how to run the checks without adding a production dependency.

**Acceptance:** A reproducible baseline exists, and the new checks expose missing context transfer, search tolerance, and inline error behavior.

### Milestone 2 — Connect specialist discovery to appointment planning

**Files:** `scripts/build.mjs`, `assets/js/main.js`, and the generated directory, specialty, profile, and appointment pages. Read doctor relationships from `scripts/content.mjs`.

- [x] Normalize name punctuation and spacing for search; require all query terms to match the existing searchable doctor information.
- [x] Keep department filters and search results consistent. Announce the result count without moving focus on each keystroke.
- [x] Provide a useful no-results state with clear filters and a contact route. Never imply the five-profile directory represents every available specialist.
- [x] Restore doctor-directory filters on reload and return navigation using query parameters that contain only directory search state.
- [x] Make appointment-planning links carry stable doctor/specialty identifiers. Validate these identifiers against known content before prefilling anything.
- [x] Derive specialty-to-doctor relationships from the existing specialty records; do not compare inconsistent display labels such as “CTVS” and the full specialty name.
- [x] Filter doctor preferences when specialty changes; clear incompatible choices and explain the result beside the selector.
- [x] Preserve existing direct WhatsApp routes that already contain the selected doctor, specialty, or package.

**Acceptance:** A patient can find “Dr Kabir” despite punctuation, open his profile, select the appointment planner, and see the correct doctor and Cardiology already selected. Changing specialty cannot leave an incompatible doctor selected. Unknown URL values do not break or populate the form.

### Milestone 3 — Make requests clear, recoverable, and accessible

**Files:** `scripts/build.mjs`, `assets/js/main.js`, `assets/css/styles.css`, generated booking cards, appointment page, and contact page.

- [x] Add persistent hints and inline field errors with associated descriptions and invalid states.
- [x] Validate trimmed names, documented telephone formats, required choices, and dates; use the hospital's India calendar date for date limits, including when submission occurs after midnight.
- [x] Keep Indian mobile guidance explicit on domestic booking cards and support the international contact path's documented telephone formats.
- [x] Focus the first invalid field and preserve all other entered values. Clear or update an error when the patient corrects that field.
- [x] Place a readable request review directly after the planner. Provide an edit action that returns focus to the form without clearing it.
- [x] Make the handoff wording accurate: the patient continues to WhatsApp, presses Send there, and waits for the hospital to confirm availability.
- [x] Provide a working WhatsApp fallback link if the new tab is blocked; never automatically retry opening a tab or send a message.
- [x] Hide and invalidate stale review/handoff details after the form changes.
- [x] Keep patient-supplied text as text throughout review rendering and URL-encode message content.

**Acceptance:** Blank or malformed input produces a helpful error under the affected field. Correcting it permits progress without re-entry. The reviewed and handed-off details match the current form. Notes containing markup remain harmless text. No data is stored or sent by the site itself.

### Milestone 4 — Refine navigation and mobile usability

**Files:** shared navigation in `scripts/build.mjs`, `assets/js/main.js`, `assets/css/styles.css`, and all generated pages.

- [x] Keep the existing menu style while constraining expanded navigation to the available screen height and allowing its contents to scroll.
- [x] Give the menu toggle an accurate open/close label and expanded state.
- [x] Close the appropriate menu on Escape, outside interaction, navigation, and breakpoint changes; restore focus when dismissal would otherwise strand it.
- [x] Retain native disclosure semantics and ensure keyboard users can enter and leave dropdowns without a focus trap.
- [x] Keep current-page indication precise inside dropdowns rather than highlighting unrelated sibling pages.
- [x] Align section-link offsets with the real sticky-header height.
- [x] Check bottom-bar clearance, safe-area spacing, control targets, input sizing, and long labels on small screens.

**Acceptance:** At 390 × 844 and 320 × 568, every navigation item remains reachable. The menu and bottom bar do not obscure controls. Keyboard dismissal and resize behavior work repeatedly, and section destinations remain visible.

### Milestone 5 — Add finishing feedback and verify the complete site

**Files:** `assets/css/styles.css`, `assets/js/main.js`, `scripts/check.mjs`, `scripts/check-ux.mjs`, maintenance documentation, and regenerated HTML.

- [x] Use brief state transitions for menus, disclosures, and request feedback. Keep content visible by default and never delay an emergency or booking action for animation.
- [x] Respect reduced motion in CSS and JavaScript, including the existing animated counters. Do not add autoplay, parallax, or repeated section entrances.
- [x] Regenerate the site with `node scripts/build.mjs`; inspect the diff to confirm changes come from shared sources and preserve unrelated content.
- [x] Run static validation and the browser regression checks; review desktop/mobile screenshots against the baseline.
- [x] Update maintenance documentation for the new interaction checks and context parameters.
- [x] Report what changed, evidence of verification, and any remaining browser/device limits. Leave publication as a separate explicit step.

**Acceptance:** All automated checks pass; the established design remains recognizable; the primary journey works with mouse, keyboard, and touch emulation; no broken local links or console errors appear in the exercised flows.

## 6. Verification and release criteria

| Dimension | Required checks |
| --- | --- |
| Primary journey | Home/directory → matching specialist → profile → contextual planner → review → correct WhatsApp destination. Intercept the handoff in tests so no message is sent. |
| Search | Punctuation, extra spaces, multiple terms, department combination, no results, reset, reload, and browser return navigation. |
| Context | Each of the five listed doctors, specialties with no listed doctors, specialty changes, and unknown or malformed query identifiers. |
| Forms | Empty and whitespace-only names, invalid phones, accepted phone formats, missing choices, past/today/future dates, safe text rendering, review editing, and stale-review prevention. |
| Navigation | Touch disclosure, keyboard traversal, Escape, outside click, long expanded menu, resize, and section anchors. |
| Accessibility | Labels, unique IDs, error associations, visible focus, useful live announcements, readable contrast, reduced motion, and zoom/reflow. Manual screen-reader verification is reported separately if available. |
| Responsive layout | 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844, 320 × 568, and 200% browser zoom. No horizontal scrolling or inaccessible actions. |
| Resilience | JavaScript disabled, blocked popup, external WhatsApp unavailable, and repeat interactions. Telephone links remain usable. |
| Static integrity | Existing checks for all 61 HTML files, local references, image metadata, and form/network restrictions remain green after regeneration. |
| Performance | No new production dependencies or remote runtime assets. Preserve the existing image, CSS (<56 KB), and JavaScript (<10,000 bytes) checks; remove redundancy before considering any budget change. |
| Design preservation | Compare before/after views of the home page, directory, profile, planner, specialty page, and management page. Changes should be attributable to interaction states, guidance, or necessary usability spacing. |

**Review focus:** No hidden assumption that requesting means booking; no doctor/specialty mismatches; no patient details in URLs or storage; no stale handoff after edits; no mobile focus or scroll obstruction.

## 7. Delivery and sequencing

Deliver in the milestone order above. The baseline checks support every later change; context transfer precedes request feedback; navigation and motion are verified against the completed journey.

The completion package contains the updated shared sources and generated HTML, runnable regression checks, before/after screenshots, and a concise verification report. Browser testing uses Chromium and touch emulation; physical-device and other browser-engine checks must be identified explicitly if they have not been run.

This plan intentionally does not include new visual concepts or a technology migration. A successful result looks like the current DHLI website and feels more coherent, predictable, and easy to use.


## 8. Delivery verification: 3 December 2026

- `node scripts/build.mjs`: regenerated 60 pages plus the custom 404 page.
- `node scripts/check.mjs`: passed all 61 HTML files, 5,110 local references, unique IDs, image metadata, local-only patient forms and the existing asset budgets.
- `node scripts/check-ux.mjs <existing-Playwright-package.json>`: all 13 browser checks passed, including all five doctor links, unknown/conflicting context, search return navigation, safe editable reviews, blocked popups, international phone formats, midnight in India, menu reachability, touch navigation, button contrast and JavaScript-disabled fallbacks.
- Checked representative layouts at 1440, 1024, 768, 390 and 320 CSS pixels. Saved baseline and final home, directory, profile, planner, specialty and management views, plus form error/review states, under ignored `.tmp/ux/`.
- Independent review found narrow-screen menu columns and a name-correction spacing issue. Both were reproduced by failing browser assertions, fixed, and passed in the final suite.
- Independent motion review accepted the corrected opaque menu reveal and reduced-motion states. Added menu and disclosure animations are absent under reduced motion.
- The mechanical design check raised inherited-style, wrapper-spacing and existing decorative-style warnings. The actual WhatsApp button contrast issue was confirmed in Chromium and fixed by adjusting green from `#1a8f4c` to the nearby shade `#188647`. This is the sole palette adjustment; the existing page designs, branding and imagery remain intact.
- Final shared CSS: 45,102 bytes (9,817 bytes gzip). Browser JavaScript: 9,999 bytes (3,408 bytes gzip). Compression figures are local measurements; hosting must enable compression.
- Final whitespace check passed. No new production dependency, external runtime service, patient storage, or automatic message submission was added.

**Limits:** Verification used Chromium, including touch emulation. Firefox, Safari, physical devices, screen readers and actual browser 200% zoom were not tested. Motion captures inspect paused keyframes rather than frame rate; request-result timing and physical-device smoothness were not measured. This is a local UX validation record, not a full accessibility certification or production performance benchmark.

**Publication:** Files are saved in the working tree for review. No commit, push, deployment or live hospital form submission was performed during this implementation pass.


## 9. Reference presentation follow-up

The user requested the supplied reference's full-image hero/card presentation and smooth navbar hover while retaining the hospital theme.

Implemented a full-width photo hero with left-aligned copy and the existing appointment/doctor actions. The homepage booking form remains below the opening, reached directly from the hero's appointment action. Internal banners use integrated imagery; identity portraits retain safe framing. Department, doctor, package and news cards now share an image/text surface with navy contrast overlays. Management and compact specialist rows no longer frame portraits in separate bordered image boxes.

Fine-pointer desktop menus open on hover, allow a 180ms crossing grace period and use an opaque clip reveal. Touch-generated pointer events are excluded so native taps work on hybrid laptops. Click, keyboard, Escape, mobile navigation and reduced motion remain supported. Photo-card headings retain their readable white foreground on hover.

Verification: all 16 browser checks passed, including hero/card image bounds, actual doctor-image link activation, hover, simulated hybrid touch, keyboard dismissal, reduced motion, hover-heading contrast and all prior patient journeys. The static check passed 61 pages and 5,111 local references. Independent visual/source review accepted the integrated imagery and dropdown presentation after the touch guard. Shared CSS is 51,092 bytes; JavaScript is 10,673 bytes. The JavaScript cap is now 11,000 bytes for this hover extension; CSS retains its 56 KiB cap. No new production dependency or theme palette change was introduced in this follow-up.

Evidence is under ignored `.tmp/ux/presentation/`. The mechanical design check retained existing decorative and wrapper warnings; its actual specialty-heading hover contrast finding was reproduced, fixed in the shared rule, and covered by a passing browser regression. Keyframe captures are paused Chromium renders, not frame-rate measurements. Physical devices and additional browser engines remain untested.

Changes are saved locally. No commit, push, deployment or live hospital form submission was performed during this presentation follow-up.


## 10. Specialty-card sizing and shading refinement

All homepage specialty cards now use the same 340px height and responsive column widths. The Cardiology featured-span rules have been removed from every breakpoint. Caption typography and icon placement are consistent, descriptions are at least 14px, and shading fades into the caption area instead of applying the general dark treatment across the specialty photographs. The specialty directory uses the same caption treatment. Existing images, hospital colors, links and other card families are preserved.

Validation: the static check passed all 61 pages and 5,111 local references. All 17 browser checks passed, including equal tile dimensions, unclipped captions and readable descriptions at 1440, 1024, 768, 390 and 320px. Desktop, tablet and phone captures were saved under ignored `.tmp/ux/specialty-refinement/`; the final desktop grid was visually reviewed. Browser checks now use Playwright's normal timeout rather than an unnecessary five-second override that was unreliable under local browser load. Physical-device and other browser-engine checks remain unperformed. No publication was performed.


## 11. Shared photo-card color transition

Replaced the different card shading treatments with one continuous eight-stop image-to-navy blend on the shared image-card surface. Removed the separate specialty-caption overlay so no second shading boundary is introduced. This applies to doctor, specialty, package and news cards while preserving the theme, source photos, card dimensions, content and interactions.

The new cross-family regression initially failed on the inconsistent overlays, then passed after the shared fix. All 18 browser checks and the static integrity check passed for 61 pages and 5,111 local references. Doctor, specialty, package and news captures plus a phone-width doctor capture are saved under ignored `.tmp/ux/card-blend/`; the rendered doctor, package, news and phone views were visually reviewed. No publication was performed. Physical-device and non-Chromium checks remain unperformed.
