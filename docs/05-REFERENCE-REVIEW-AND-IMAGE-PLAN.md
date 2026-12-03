# Hospital reference review and image plan

Reviewed 25 November 2026, before this enhancement pass. This extends the existing DHLI build; HTML, CSS and vanilla JavaScript remain the only browser technologies.

## Shri Balaji Hospital review

Inspected the [homepage](https://shribalajihospital.com/), [doctor directory](https://shribalajihospital.com/find-doctor.html), [centres of excellence](https://shribalajihospital.com/center-of-excellence.html), and [patient care](https://shribalajihospital.com/patient-care.html) in the browser. Reviewed the homepage at desktop and a narrow viewport and clicked a specialty tab.

Distinctive elements observed: a large hospital exterior immediately establishes place; emergency/appointment/check-up numbers are prominent; the homepage groups specialties into tabs; leadership, patient voices, video and news reinforce the institution's identity. The patient guide explains admission, discharge, visitor arrangements and what patients can expect, going beyond a generic services brochure.

Useful adaptations: focused specialty discovery and a practical visit journey. Do not copy its credentials, counts, clinical claims, doctors, photographs or hospital-specific policies. The narrow-width view retained a wide desktop composition and the doctor page was a large table, so these are not patterns to reproduce.

## Venkateshwar Hospital review

Inspected the [homepage](https://www.venkateshwarhospitals.com/), [doctor search](https://www.venkateshwarhospitals.com/find-a-doctor.php), [cardiology](https://www.venkateshwarhospitals.com/cardiology.php), and [international patient page](https://www.venkateshwarhospitals.com/international-patient.php). Reviewed the homepage visually and the international page at mobile width. No forms were submitted.

Distinctive elements observed: treatment-specific hero imagery; illustrated/photo-led excellence centres; highly visible appointment, doctor and enquiry actions; separate prevention, technology and international-care sections; clinical detail followed by related specialists and FAQs. The mobile page offers a persistent lower action bar. International services are presented as a supported journey, including estimates, travel and follow-up.

Useful adaptations: context-specific images, related specialist links, practical FAQs and mobile access to the most useful actions. Do not transplant robotic equipment, treatment promises, facilities, staff or accreditation figures into DHLI. Payments and online reports require real integrations and will not be simulated. Automatic sliders and large media downloads would conflict with this project's lightweight requirement.

## Current DHLI gaps

- Homepage specialty, package and news sections depend heavily on icons or text.
- All specialty details begin with similar plain banners, losing visual context.
- The health-package directory has no photos to distinguish the types of check-up.
- Patient preparation, consultation and follow-up information could form a clearer journey.
- The floating emergency button provides only one persistent mobile action.
- Existing doctor portraits are valuable and should remain authentic, rather than be replaced with anonymous stock doctors.

## Implementation decisions

1. Replace the homepage's six generic specialty tiles with a lightweight, keyboard-accessible four-panel specialty explorer: heart, lung, cancer and surgery care. Each panel has a relevant image, short DHLI-specific overview and real detail/specialist links. Without JS all panels remain available.
2. Use contextual images in all 13 department directory cards and detail banners. Reuse appropriate source imagery for related services, rather than inventing facility photographs.
3. Add check-up photography to the homepage package feature and package cards; use source article images where suitable in the news section.
4. Add links within specialty pages to services, specialists and practical consultation FAQs. Expand the patient guide around preparing, arriving and going home, without copying another hospital's policies.
5. Add a compact mobile bar for finding a doctor, appointment planning and calling DHLI. Make room for it so it does not cover content; keep the existing desktop emergency shortcut.
6. Extend the photo gallery with clearly captioned medical-context images. Distinguish source illustrations from verified doctor portraits and the existing exterior rendering.
7. Preserve all existing URLs, factual copy, planner validation, doctor filters and static-site boundaries.

## Image sourcing and placement

All newly acquired assets come from the original DHLI website, observed through browser page-asset tools. The two reference sites are sources of interaction/composition ideas only. DHLI already uses a mix of illustrative stock photography and medical illustrations; captions and alt text should describe the visible subject, never assert that anonymous subjects or rooms are actual DHLI staff/facilities.

| Context | Image subject | Intended placement |
| --- | --- | --- |
| Cardiology | Hands holding a heart model with stethoscope | Heart explorer, directory card, department banner |
| Lung care | Clinician reviewing a chest X-ray | Lung explorer, pulmonology and imaging context |
| Oncology | Cancer-care consultation | Cancer explorer and oncology banner |
| Surgery | Existing DHLI surgery source image | Surgical explorer and surgical departments |
| Orthopaedics | Mobility examination | Orthopaedic card and banner |
| Nephrology | Source kidney illustration, after visual inspection | Kidney card and banner |
| Diabetes | Blood-glucose monitoring | Diabetes card and banner |
| Dental | Dental examination | Dental card and banner |
| Neurology | Brain/medical illustration | Neurology card and banner |
| Digestive/metabolic care | Source department illustration, after inspection | Gastroenterology/bariatric context |
| Preventive health | Doctor consultation and package-specific imagery | Package feature and cards |
| General consultation | Doctor/patient consultation | Internal medicine, patient planning and international support |

Keep subject placement intentional, use descriptive alt text, reserve dimensions and use native lazy loading below the opening viewport. Prepare WebP images with small card variants so thumbnails do not download banner-sized files. No image library or external image service at runtime.

## Change scope and verification

Changes reach `scripts/build.mjs`, content/image metadata, shared CSS and JS, generated HTML, static integrity checks and documentation. No backend, patient storage, external submission or new runtime dependency is added.

Verify the explorer with pointer and keyboard, no-results doctor filtering, the existing planner, in-page links, mobile action bar, image loading, all local references and representative page templates at 360/390/768/1440 pixels. Record actual asset sizes and any verification limits after completion.

## Implemented result and validation

All seven decisions above are implemented. The opening hero now shows a doctor discussing an X-ray with an older patient; prevention uses health-planning imagery, and the international section uses a consultation scene. These are contextual DHLI source images, not newly verified photos of its staff. Department banners and all 13 directory cards share a relevant image mapping; seven packages and the three homepage news items have corresponding imagery. The selected gallery now has six captioned images.

The image inventory contains 18 new primary WebP assets plus responsive variants, totaling 488.0 KiB. Primary images are at most 960px wide and below 100 KB each; eligible images have 480px alternatives below 30 KB. Exact source URLs, dimensions and alt descriptions are recorded in `scripts/image-manifest.json`. `scripts/image-context.mjs` is the placement map. These optimized files are already prepared and do not require an image service or library in the browser.

Validation on 25 November 2026:

- Regenerated all 60 pages plus the custom 404; the integrity check passed for 61 files and 4,116 local references, with responsive candidates validated separately.
- Checked four explorer panels, 13 department photos, seven package photos and per-image/total byte budgets.
- Tested eight routes at 360, 390, 768 and 1440px (32 observations): no horizontal overflow or completed broken image loads.
- Tested tab clicks, left/right navigation, Home, End and wraparound; exactly one panel remained visible after enhancement.
- Followed the specialty FAQ anchor, mobile appointment and doctor links. Rechecked the local planner review and doctor filtering/no-results/clear behavior. No real booking was sent.
- Reviewed desktop and mobile image crops and the shared CSS spacing. Detector output contained only seven wrapper-padding warnings; existing inner container/section spacing addresses those warnings visually.
- Shared CSS: 34,547 bytes raw / 7,607 gzip; browser JS: 6,366 / 1,978; homepage HTML: 27,932 / 6,169. Gzip values are computed sizes, not a claim about production transfer configuration.

No production Lighthouse run, real-device or separate JavaScript-disabled browser session was performed. The generated markup retains all explorer content without JavaScript. Booking, report upload and payments still require genuine backend integrations. Existing DHLI factual content and source-image rights must be confirmed by the hospital before publication.
