# Static DHLI website specification

Written after browser analysis and before website implementation on 25 November 2026.

## Objective

Rebuild the public hospital site as a lightweight, responsive multi-page website using HTML, CSS and vanilla JavaScript only. Preserve the recognizable DHLI logo, red/blue palette and practical patient information. Prioritize finding a department, choosing a doctor, planning a visit and contacting the hospital.

## Approach and scope

Use real, separate HTML documents with content rendered into the files before delivery. Shared CSS and one deferred JavaScript file provide styling and small enhancements. A development-only JavaScript generator keeps repeated navigation and footer consistent; visitors need no runtime framework, package installation or build service. A client-rendered SPA would make navigation/content depend on JavaScript; copying WordPress would retain unnecessary dependencies. Neither fits this brief.

Keep existing public URL directory names where practical, including legacy spellings, for compatibility. Add a specialties directory, services index and useful static 404. Rebuild the hospital, patient, specialty and doctor pages. Preserve news and media pathways with curated source links where the complete archive was not reviewed. Do not fabricate reviews, photos, accreditation certificates, exact available slots or backend capabilities.

## Visual system

- Scene: patients and families use phones while travelling or arranging care; bright backgrounds, strong contrast and direct actions support quick reading.
- White base; deep navy headings; hospital blue for navigation and informational areas; red for appointment and emergency actions; pale blue supporting sections.
- System sans-serif text removes font downloads and broken localhost requests.
- Wide desktop layout with a compact utility strip, logo/navigation, photographic static hero and five clearly labeled quick actions.
- At narrower widths, navigation becomes an accessible expandable menu; multi-column sections become two then one column.
- Reuse DHLI photography and logo from observed source assets, stored locally. Size photographs to their display role; avoid loading entire media archives.
- Body text at least 16px; clear focus rings; comfortable controls; reduced-motion support; no automatically moving sliders.

## File structure

```
index.html
<source-page-slug>/index.html
rtcl_listing/<doctor-slug>/index.html
assets/css/styles.css
assets/js/main.js
assets/images/*
docs/01-SOURCE-AUDIT.md
docs/02-BUILD-SPECIFICATION.md
docs/03-IMPLEMENTATION-GUIDE.md
scripts/build.mjs
scripts/check.mjs
scripts/serve.mjs
404.html
```

Every HTML page contains its own title, description, navigation, main landmark and footer. Use relative links so files work on static hosting and under subdirectories. No external CSS, script, font library, UI framework, jQuery, Bootstrap, analytics, carousel or icon font.

## Components and behavior

| Component | Implementation |
| --- | --- |
| Header | Real links, active page, disclosure submenus and compact mobile toggle; Escape closes menus |
| Hero | One optimized local image, visible text and two primary actions |
| Quick actions | Doctor search, appointment planning, packages, patient care, second opinion |
| Specialty directory | All 13 departments link to individual HTML pages |
| Doctor directory | Search by name and filter department; visible results count and no-results message; all cards available without JS |
| Doctor details | Verified portrait, name, role, qualifications, brief profile, appointment link |
| Health packages | Seven observed packages; visible prices with confirmation note; expandable investigations |
| Appointment planner | Labeled fields, native validation, future/local-date check and clear local-only review; phone link for actual booking |
| Contact planner | Prepare an enquiry locally; never claim a message was sent |
| Second opinion | Explain contacting the coordinator; no medical file upload or local persistence in this static build |
| Patient information | OPD hours, location, emergency access, insurance guidance and native details/summary FAQs |
| News/media | Curated source-derived items; honest links to original articles/media archives |
| Footer | Contact details, department links, practical patient links and original-site reference |

## Static-site integration boundary

HTML/CSS/JS alone cannot accept and secure patient records, send email/SMS, reserve a clinical slot or confirm an appointment. Forms are explicitly labeled local preparation tools. Values stay in the current page memory, are not placed in URLs or browser storage, and are not submitted to the live hospital. A future booking integration must add a reviewed HTTPS endpoint, server validation, consent/privacy handling, access controls, retention policy and real delivery/booking status. That integration is outside this build.

## Accessibility, performance and SEO

- Semantic landmarks, one H1 per page, logical headings, skip link, descriptive labels, aria-expanded and aria-current.
- Keyboard-operable navigation and FAQs; touch targets around 44px; errors and result updates announced politely.
- Grid/flexbox with fluid widths, wrapping text and no horizontal page overflow at 360/390/768/1440 widths.
- Shared cached CSS/JS, no third-party requests on load, lazy-loaded below-fold images, explicit dimensions, eager hero, no video autoplay.
- Aim for shared CSS under 25 KB and JS under 10 KB uncompressed. Optimize source photography rather than claim unmeasured speed scores.
- Unique titles/descriptions, local favicon, meaningful anchor labels, static content usable without JS.
- Static hosting should enable Brotli/gzip, HTTPS and long asset cache lifetimes; deployment is not required to use the local deliverable.

## Implementation sequence

1. Complete and save this specification and source audit.
2. Copy inspected assets into the workspace and document their provenance.
3. Implement common page shell, responsive styles and behavior.
4. Populate homepage, all specialties, hospital/patient pages, doctor profiles, packages and source archive pathways.
5. Generate HTML; validate links, image files, headings and asset budgets.
6. Serve locally and test desktop/mobile navigation, filters, empty states, FAQs, forms and image rendering in a browser.
7. Record exact checks and remaining integration/content limitations in the implementation guide.

## Acceptance criteria

All primary navigation and quick actions lead to real pages; all 13 specialties and five verified doctor profiles exist; mobile navigation and filtering work; no false booking/message confirmation; no live submissions; no unrequested dependencies; no broken local links/assets; documentation explains assets, architecture, maintenance, running, validation and limitations.
