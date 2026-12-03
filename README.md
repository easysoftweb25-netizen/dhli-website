# Delhi Heart & Lung Institute — static website

A responsive recreation of [dhli.in](https://dhli.in/) using HTML, CSS and vanilla JavaScript. No framework, runtime dependencies, external fonts or installation step.

Open `index.html` directly, or use a local preview:

```powershell
node scripts/serve.mjs
```

Then visit **http://127.0.0.1:4173/**. Stop the server with Ctrl+C. To choose another port in PowerShell: `$env:PORT = '4174'` before starting it.

The delivered HTML is ready to use. Node is only needed for the optional development scripts.

## Documentation

- [Browser analysis and source inventory](docs/01-SOURCE-AUDIT.md)
- [Specification written before implementation](docs/02-BUILD-SPECIFICATION.md)
- [Implementation, assets, maintenance and validation](docs/03-IMPLEMENTATION-GUIDE.md)
- [Implementation plan](docs/04-IMPLEMENTATION-PLAN.md)
- [Hospital reference review, image plan and enhancement results](docs/05-REFERENCE-REVIEW-AND-IMAGE-PLAN.md)
- [Visual system](DESIGN.md)

## Maintain and verify

```powershell
node scripts/build.mjs
node scripts/check.mjs
```

Edit shared page content in `scripts/content.mjs` and layouts/copy in `scripts/build.mjs`, then regenerate. Edit styling in `assets/css/styles.css` and interactions in `assets/js/main.js`. You can also edit individual HTML files directly, but regeneration will overwrite those changes.

Doctor search supports names, departments and clinical interests. Profile and specialty appointment links preselect the relevant care team; the planner keeps doctor choices compatible with the selected specialty. Forms provide inline validation, an editable review and a WhatsApp fallback link. Requests still require hospital confirmation.

Browser regression checks and appointment-context parameters are documented in [the maintenance guide](docs/03-IMPLEMENTATION-GUIDE.md#patient-experience-update-3-december-2026).

The reference-inspired enhancement adds a four-panel specialty explorer, contextual imagery across all 13 specialties and seven health packages, practical patient guidance and a mobile patient-action bar. Image mappings live in `scripts/image-context.mjs`; image dimensions, descriptions and original DHLI source URLs live in `scripts/image-manifest.json`. All images are served locally.

Booking forms and "Book" buttons open WhatsApp with the patient's details prefilled; the patient presses Send in WhatsApp, and nothing is stored or transmitted by the site. The WhatsApp number is the `WHATSAPP` constant in `scripts/content.mjs` (regenerate after changing it). Design: [docs/superpowers/specs/2026-11-30-indian-hospital-redesign-design.md](docs/superpowers/specs/2026-11-30-indian-hospital-redesign-design.md).

Appointment and enquiry planners review information locally. They do not send messages, upload reports or book appointments. News articles and complete media archives link to the original site. See the implementation guide for the exact scope and remaining integration work.
# dhli-website


The reference presentation uses full-width image heroes and a shared image/text surface for photo cards, preserving the hospital palette. The homepage appointment form is below the hero. Desktop dropdowns open on hover with a brief reveal; touch and keyboard disclosure controls remain available.
