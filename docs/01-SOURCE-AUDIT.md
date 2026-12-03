# DHLI live-site audit

Inspected on 25 November 2026. Reference: https://dhli.in/ (the comma in the supplied link was treated as punctuation).

## Method and evidence

Used the in-app browser to inspect the rendered website, its navigation, DOM text, form controls, image inventory and computed styles. Examined the home page at desktop (1440 × 1000), the default narrow browser viewport, and doctor search at mobile (390 × 844). Opened the mobile drawer and inspected its expanded state. Read all 13 specialty pages and all five profiles exposed by the doctor directory. No live forms were submitted and no patient information was entered.

This is a public-facing reconstruction audit, not a server, security, clinical, or exhaustive historical-media audit. Hidden CMS content and every archived article/video were not examined. Browser rendering changes after deferred scripts finish, so initial empty images and counters are not reliable final measurements.

## Existing identity and composition

- Hospital: Delhi Heart & Lung Institute, a unit of Apex Heart Care Pvt. Ltd.
- Source describes a 100-bed hospital established in 2003 with NABH and NABL accreditation.
- White header with DHLI logo, blue utility bar, blue navigation, red appointment buttons.
- Desktop navigation: Home; About DHLI; Specialities; Doctor; Patient & Visitors; International Patient; Contact Us; Book an Appointment.
- About and patient navigation contain nested menus; mobile uses a large slide-out drawer.
- Typography mixes Montserrat, Poppins, Roboto, Assistant and Roboto Slab declarations.
- Homepage: rotating hero; five quick actions; doctor/emergency/appointment introduction; welcome; six services; hospital statistics; 13 specialty carousel; equipment highlights; patient testimonials and video carousel; international services; news/blog carousel; four-column footer.
- Repeated components: page banners, breadcrumbs, specialty copy, appointment and callback forms, doctor cards, package cards, FAQs, footer links and floating WhatsApp action.

## Public contact information

| Purpose | Source value |
| --- | --- |
| Address | 3-MM II, Panchkuian Road, New Delhi 110055, India |
| Main helpline | 011-42999999 |
| Appointment line | 011-42999888 / 011-42999999 |
| Emergency / WhatsApp | +91 7838103103 |
| Email | info@dhli.in |
| Access | Near R.K. Ashram Metro Station |
| OPD | Monday–Saturday, 8 AM–8 PM |
| Health checks | 9 AM–5 PM; source conflicts over Sunday availability—confirm by phone |

## Pages opened and content inventory

### Hospital and patient pages

| Source path | Observed content / rebuild treatment |
| --- | --- |
| `/` | Full homepage architecture; preserve identity and key pathways, simplify automatic motion |
| `/infrastructure-facility/` | Integrated cardiopulmonary care; 100 beds; ICU, modular OTs, diagnostics, pharmacy, teaching/research |
| `/quality-accrediations/` | NABH hospital and NABL laboratory descriptions; correct spelling in presentation |
| `/chairman-msg/` | Message attributed to Padma Shri Dr. Kamal Kumar Sethi |
| `/vision-mission/` | Modern technology, quality/safety; affordable healthcare |
| `/key-management/` | Kamal Kumar Sethi, Anup Soni, H.M.P. Singh, Neelam Sethi, Jay Kumar, V.K. Khurana, Sanjeev Kumar Sharma |
| `/all-doctor/` | Five cards: Kamal K. Sethi, Kabir Sethi, Anshu Priya, Ashok K Gupta, Vinod Mittal |
| `/find-a-doctor/` | Department select and keyword search; four categories |
| `/appt/` | Exposes literal `[bookingpress_form]`, followed by appointment phone numbers |
| `/health-packages/` | Seven packages, INR prices, example investigations, preparation instructions |
| `/patient-care/` | OPD, IPD, insurance/TPA, emergency/ambulance |
| `/second-opinion/` | Name, contact, email, location, specialty, report upload (3 MB) and message |
| `/internationl-patient/` | Coordinator, treatment estimate, visa/travel, transfers, language help, stay, follow-up and FAQs |
| `/opd-timings/` | OPD 8 AM–8 PM Monday–Saturday; contradictory health-check Sunday descriptions |
| `/emergency-services/` | Emergency, ambulance, radiology, laboratory, blood bank, pharmacy, non-invasive lab, physiotherapy |
| `/ambulance-services/` | Emergency phone and ALS/BLS transport descriptions; contains unfinished editorial placeholders |
| `/patient-reviews-feedback/` | Long testimonial collection and review link |
| `/kmy-yatries-testimonials/` | Media-led gallery, Load More |
| `/tpa-corporate-information/` | Long insurer, corporate and government-scheme lists; cashless terms need confirmation |
| `/news-and-events/` | Ten current news/blog entries |
| `/press-releases/` | Two release entries dated 21 October 2025 |
| `/photo-gallery/` | All / DHLI / Camp / Awards / Other filters and Load More |
| `/video-gallery/` | All / DHLI / Event / Other filters and Load More |
| `/contact/` | Address, directions, telephone/email and enquiry/feedback form |

### All specialty pages opened

| Path | Department and important services |
| --- | --- |
| `/cardiology-2/` | Preventive, non-invasive, interventional, structural heart, rhythm/device therapy; ECG, echo, angiography, TAVI |
| `/cardio-thoracic-vascular-surgery/` | CABG, valve repair/replacement, thoracic and vascular surgery, post-operative ICU |
| `/pulmonology-critical-care-sleep-medicine-2/` | Respiratory illness, bronchoscopy/EBUS, pulmonary function testing, sleep studies, critical care |
| `/oncology-medical-surgical/` | Medical and surgical oncology, chemotherapy, immunotherapy, targeted therapy, supportive care |
| `/orthopaedics/` | Trauma, joint replacement, arthroscopy, spine care, rehabilitation |
| `/nephrology/` | AKI/CKD, diabetic kidney disease, dialysis, critical-care nephrology |
| `/diabetology/` | Type 1, type 2, gestational diabetes; complication screening, monitoring, nutrition |
| `/internal-medicine/` | Adult medicine, acute/chronic illness, infection, preventive care and coordination |
| `/general-minimal-access/` | Open/laparoscopic abdominal, hernia, breast/thyroid and soft-tissue surgery |
| `/dental-1/` | Preventive, restorative, cosmetic dentistry, oral surgery and medically coordinated dental care |
| `/neurology/` | Brain, spinal cord, nerve and muscle disorders; stroke, epilepsy and rehabilitation |
| `/gastroenterology/` | Digestive, liver, pancreatic and biliary care; endoscopy and colonoscopy |
| `/bariatric-weight-loss-surgery/` | Metabolic surgery, sleeve/bypass options, multidisciplinary assessment and follow-up |

### Doctor profile pages opened

All five `/rtcl_listing/dr-…/` pages were read. Credentials, role and portrait links were inspected. The rebuild uses brief factual biographies and source credentials; it does not invent availability, consultation fees or appointment slots. Vinod Mittal's source has conflicting experience figures, so the rebuild omits that number.

## Issues to address

1. Unresolved booking shortcode means the appointment page does not render a booking system.
2. Font requests include `http://localhost/hosp/…` and `http://localhost/dhli/…`. These cannot serve production visitors reliably.
3. A homepage doctor link resolves to `http://all%20doctor/`; specialty carousel links initially appeared comma-concatenated before deferred scripts repaired them.
4. Several unrelated services all link to the emergency-services directory.
5. Statistics differ between pages and initially show zero; do not migrate unverified counters.
6. Ambulance copy includes prompts such as “The geographical area you serve” and illustrative response times. These are not confirmed service guarantees.
7. Health-check instructions include blanket medication changes. Do not republish medication-stop instructions as general advice; direct patients to their treating clinician.
8. Long rotating carousels duplicate content, load extra assets and hide information. Use a static hero and normal grids.
9. Many image alt attributes are empty or filename-based. Provide descriptive alternatives for informative images.
10. Asset inventory at one rendered homepage state reported 52 stylesheets, 59 scripts and 10 fonts. This is an inventory count, not a byte-size or Lighthouse measurement.

## Content handling

Preserve public hospital facts, primary departments, doctor identities and patient pathways. Condense repetitive marketing copy. Package prices are observed source prices, not guaranteed current quotes. Clinical suitability, prices, hours and insurance eligibility must be confirmed with DHLI. Archived media and long clinical articles may link to the original source rather than implying a complete CMS migration.
