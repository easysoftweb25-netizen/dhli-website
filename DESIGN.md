# DHLI design system

The live DHLI site is the visual reference. Preserve its logo and red/blue healthcare identity while simplifying repetitive motion and strengthening information hierarchy.

Mode: patient-facing informational pages combine Persuade and Read. Patient pathways take priority over decoration.

## Tokens

| Role | Value |
| --- | --- |
| Primary navy | #103654 |
| Hospital blue | #075496 |
| Appointment red | #bd2032 |
| Text | #364d5e |
| Muted text | #5b6f7d |
| Pale section | #eef6fa |
| Border | #dce6ec |
| Background | #ffffff |
| Font | system-ui, Segoe UI, Arial, sans-serif |
| Container | 1240px maximum, fluid side gutters |
| Space scale | 4, 8, 12, 16, 24, 32, 48, 64, 88px |
| Corners | 6px buttons/fields; 12px cards; 20px photographic frames |

## Composition and interaction

Compact utility strip and white logo/navigation header retain the hospital identity. Heroes use a full-width local photograph with a navy overlay, white left-aligned text and existing red/white actions. The homepage booking form sits below the opening and is reached directly from the hero's appointment action. The established section colors, typography and hospital branding remain unchanged.

Specialty tiles use equal 340px rows and automatic columns with a 260px minimum, giving every department the same visual weight. Titles and descriptions align within a consistent caption area, and a soft navy fade sits behind the copy while the upper photograph stays clear.

Photo cards use one continuous, multi-stop navy overlay on `.image-card:before`. Keep caption backgrounds transparent and avoid adding a second overlay that creates a visible color seam. The same blend applies to doctor, specialty, package and news cards.

Photo cards share one image-and-text surface: imagery fills the card, and readable copy/actions sit over a navy gradient. Apply the shared `image-card` class to department, doctor, package and news cards. Keep identity portraits recognizable; portrait banners use contain rather than a face-destroying landscape crop. Management portraits are integrated into the same pale-blue row without a separate bordered image box.

At 1280px navigation collapses; at 760px major grids reduce to two columns; at 540px forms and most content become single-column. Headings use fluid sizing. On fine-pointer desktop devices, native disclosure menus open on hover with a 180ms grace period when leaving. Touch pointer events do not trigger hover behavior, including on hybrid laptops. Click, keyboard, Escape and outside dismissal continue to work. Dropdown and mobile-menu surfaces remain opaque during their brief clip reveals; reduced motion disables the added animations. Card hover moves only the image, never the pointer target.

The four-action mobile bar retains Emergency, WhatsApp, Book and Doctors, with bottom spacing and device safe areas. Section destinations clear the sticky header. Visible focus, readable contrast, inline validation and explicit request confirmation are part of the system.

## Management cards

Match the supplied management screenshots: seven full-width, square-cornered pale-blue rows with a portrait column integrated on the left, red role headings, blue names and the supplied leadership messages on the right. Keep portraits uncropped and preserve each person's identity. Use original DHLI management portraits, optimized locally as WebP; record their URLs and dimensions in the image manifest. Keep comfortable paragraph spacing and readable body text. At phone widths stack the portrait above the text, retaining the role/name/message hierarchy. This page uses the full content width so the messages have room; the shared header, banner and footer retain the existing DHLI system. Verify the seven people, images and responsive layout after regeneration.
