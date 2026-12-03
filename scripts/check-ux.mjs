import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { doctors, specialties, WHATSAPP } from './content.mjs';

// Pass the package.json of an existing Playwright installation; no site dependency is needed.
const require = createRequire(path.resolve(process.argv[2] || 'package.json'));
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.route('https://wa.me/**', route => route.abort());
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const output = path.resolve('.tmp/ux');
await mkdir(output, { recursive: true });
const go = slug => page.goto(`http://127.0.0.1:4173/${slug ? `${slug}/index.html` : ''}`);
const visibleDoctors = () => page.locator('[data-doctor]:visible').count();
let failures = 0;
async function check(name, run) {
  try { await run(); console.log(`PASS: ${name}`); }
  catch (error) { failures++; console.error(`FAIL: ${name}\n${error.message}`); }
}

try {
  if (process.argv.includes('--baseline')) {
    for (const [name, slug] of [['home',''], ['directory','find-a-doctor'], ['profile','rtcl_listing/dr-kabir-sethi'], ['planner','appt'], ['specialty','cardiology-2'], ['management','key-management']]) {
      await go(slug);
      await page.screenshot({ path: path.join(output, `${name}-before.png`) });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await go('');
    await page.locator('.menu-toggle').click();
    await page.screenshot({ path: path.join(output, 'menu-before.png') });
    console.log('Baseline screenshots saved to .tmp/ux.');
  } else {
    await check('heroes use one full-width image surface and keep booking below the opening', async () => {
      await go('');
      assert.equal(await page.locator('.hero-cc [data-wa-form]').count(), 0, 'The opening should not contain a separate booking panel');
      assert.equal(await page.locator('#quick-appointment [data-wa-form]').count(), 1);
      for (const slug of ['', 'cardiology-2', 'rtcl_listing/dr-kabir-sethi']) {
        await go(slug);
        const hero = page.locator(slug ? '.image-banner' : '.hero-cc');
        const bounds = await hero.boundingBox();
        const image = await hero.locator(slug ? '.banner-photo' : '.hero-cc-photo').boundingBox();
        assert(image.width >= bounds.width - 2 && image.height >= bounds.height - 2, `${slug}: hero image must fill its surface`);
        assert.equal(await hero.locator('img').evaluate(el => getComputedStyle(el).borderRadius), '0px');
      }
    });

    await check('photo cards integrate their image with the text surface', async () => {
      for (const [slug, selector] of [['', '.coe-card,.doctor-card,.price-card,.article-card'], ['specialities', '.photo-specialty'], ['health-packages', '.photo-package']]) {
        await go(slug);
        for (const card of await page.locator(selector).all()) {
          const bounds = await card.boundingBox();
          const image = await card.locator('img').first().boundingBox();
          assert(image.width >= bounds.width - 3 && image.height >= bounds.height - 3, `${selector}: image should fill the card`);
        }
        if (slug === 'specialities') {
          const card = page.locator('.photo-specialty').first();
          const heading = card.locator('h3');
          const color = await heading.evaluate(el => getComputedStyle(el).color);
          await card.hover();
          assert.equal(await heading.evaluate(el => getComputedStyle(el).color), color, 'Hover must preserve the readable heading color over the photo');
        }
      }
      await go('');
      await page.locator('.doctor-card>a:first-child').first().click({ position: { x: 100, y: 70 } });
      await page.waitForURL('**/rtcl_listing/dr-kamal-k-sethi/index.html');
    });

    await check('all photo-card families share one continuous image-to-color blend', async () => {
      let reference;
      for (const slug of ['', 'specialities', 'health-packages']) {
        await go(slug);
        for (const card of await page.locator('.image-card').all()) {
          const layers = await card.evaluate(el => ({
            overlay: getComputedStyle(el, '::before').backgroundImage,
            captions: [...el.querySelectorAll('.coe-body,.doctor-info,.price-body,.specialty-copy')].map(body => getComputedStyle(body, '::before').backgroundImage)
          }));
          assert(layers.overlay.includes('linear-gradient'), 'Every photo card needs the shared blended overlay');
          reference ||= layers.overlay;
          assert.equal(layers.overlay, reference, 'The same blend must reach every photo-card family');
          assert(layers.captions.every(background => background === 'none'), 'A second caption overlay must not create a color seam');
        }
      }
    });

    await check('specialty cards keep equal dimensions and readable captions across screen sizes', async () => {
      for (const [width, height] of [[1440,900], [1024,768], [768,1024], [390,844], [320,568]]) {
        await page.setViewportSize({ width, height });
        await go('');
        const cards = page.locator('.coe-card');
        const first = await cards.first().boundingBox();
        for (const card of await cards.all()) {
          const bounds = await card.boundingBox();
          assert(Math.abs(bounds.width - first.width) < 2 && Math.abs(bounds.height - first.height) < 2, `All specialties should have equal weight at ${width}px`);
          const caption = await card.locator('.coe-body').boundingBox();
          assert(caption.y >= bounds.y && caption.y + caption.height <= bounds.y + bounds.height + 1, 'Caption must fit inside the card');
          assert(await card.locator('.coe-body>span:last-child').evaluate(el => parseFloat(getComputedStyle(el).fontSize) >= 14), 'Descriptions must remain readable');
        }
      }
    });

    await check('desktop dropdowns open on hover, bridge into the panel and dismiss accessibly', async () => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await go('');
      const group = page.locator('[data-nav-group]').first();
      await group.dispatchEvent('pointerenter', { pointerType: 'touch' });
      assert.equal(await group.evaluate(el => el.open), false, 'Touch must not open a hover menu before its native tap');
      await group.locator('summary').hover();
      await page.waitForFunction(() => document.querySelector('[data-nav-group]').open);
      await group.locator('.dropdown a').first().hover();
      assert.equal(await group.evaluate(el => el.open), true);
      await page.locator('h1').hover();
      await page.waitForFunction(() => !document.querySelector('[data-nav-group]').open);
      await group.locator('summary').hover();
      await page.keyboard.press('Escape');
      assert.equal(await group.evaluate(el => el.open), false);
      assert.equal(await group.locator('summary').evaluate(el => el === document.activeElement), true);
      await page.mouse.move(0, 0);
      await group.locator('summary').press('Enter');
      assert.equal(await group.evaluate(el => el.open), true);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      assert.equal(await group.locator('.dropdown').evaluate(el => getComputedStyle(el).animationName), 'none');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    });

    await check('search tolerates punctuation, combines terms and restores filters', async () => {
      await go('find-a-doctor');
      await page.locator('#doctor-search').fill('  Dr Kabir  ');
      assert.equal(await visibleDoctors(), 1, 'Dr Kabir should match Dr. Kabir Sethi');
      await page.locator('#doctor-search').fill('sleep');
      assert.equal(await visibleDoctors(), 1, 'Clinical interests should be searchable');
      await page.locator('#doctor-search').fill('cardiology sethi');
      await page.locator('#department-filter').selectOption('Cardiology');
      assert.equal(await visibleDoctors(), 2);
      await page.reload();
      assert.equal(await page.locator('#doctor-search').inputValue(), 'cardiology sethi');
      assert.equal(await page.locator('#department-filter').inputValue(), 'Cardiology');
      await page.locator('[data-doctor]:visible h3 a').first().click();
      await page.goBack();
      assert.equal(await visibleDoctors(), 2);
      await page.locator('#doctor-search').fill('no such specialist');
      assert.equal(await page.locator('#no-doctors').isVisible(), true);
      await page.locator('#no-doctors [data-reset]').click();
      assert.equal(await visibleDoctors(), 5);
      assert.equal(await page.locator('#doctor-search').evaluate(el => el === document.activeElement), true);
    });

    await check('all five profiles carry a compatible doctor and specialty into the planner', async () => {
      for (const doctor of doctors) {
        await go(`rtcl_listing/${doctor.slug}`);
        await page.getByRole('link', { name: 'Plan an appointment', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('[data-planner] button[type=submit]:enabled'));
        const specialty = specialties.find(item => item.doctor?.includes(doctor.slug));
        assert.equal(await page.locator('#speciality').inputValue(), specialty.slug, doctor.name);
        assert.equal(await page.locator('#preferred-doctor').inputValue(), doctor.slug, doctor.name);
      }
      await page.locator('#speciality').selectOption('nephrology');
      assert.equal(await page.locator('#preferred-doctor').inputValue(), '');
      assert.equal(await page.locator('#preferred-doctor').isDisabled(), true);
      assert.match(await page.locator('#doctor-hint').innerText(), /hospital|team/i);
      await page.goto('http://127.0.0.1:4173/appt/index.html?doctor=unknown&speciality=unknown');
      assert.equal(await page.locator('#speciality').inputValue(), '');
      assert.equal(await page.locator('#preferred-doctor').inputValue(), '');
      await page.goto('http://127.0.0.1:4173/appt/index.html?speciality=nephrology');
      assert.equal(await page.locator('#speciality').inputValue(), 'nephrology');
      assert.equal(await page.locator('#preferred-doctor').isDisabled(), true);
      await page.goto('http://127.0.0.1:4173/appt/index.html?speciality=nephrology&doctor=dr-kabir-sethi');
      assert.equal(await page.locator('#speciality').inputValue(), 'cardiology-2');
      assert.equal(await page.locator('#preferred-doctor').inputValue(), 'dr-kabir-sethi');
    });

    await check('planner errors are inline, associated and recover without losing input', async () => {
      await go('appt');
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('#full-name').getAttribute('aria-invalid'), 'true');
      assert.equal(await page.locator('#full-name').evaluate(el => el === document.activeElement), true);
      assert.match(await page.locator('#full-name-error').innerText(), /name/i);
      assert.match(await page.locator('#full-name').getAttribute('aria-describedby'), /full-name-error/);
      await page.locator('#full-name').pressSequentially('A B');
      assert.equal(await page.locator('#full-name').inputValue(), 'A B', 'Correcting a name must preserve spaces while typing');
      await page.locator('#full-name').fill('  ');
      await page.locator('#phone').fill('+44 20 7946 0123');
      await page.locator('#speciality').selectOption('cardiology-2');
      const today = await page.locator('#preferred-date').getAttribute('min');
      await page.locator('#preferred-date').fill(today);
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('#full-name').getAttribute('aria-invalid'), 'true');
      assert.equal(await page.locator('#phone').inputValue(), '+44 20 7946 0123');
      await page.locator('#full-name').fill('Alex Patient');
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('[data-review]').isVisible(), true);
      assert.equal(await page.locator('#full-name').getAttribute('aria-invalid'), null);
    });

    await check('review is safe, editable, current and creates an explicit WhatsApp handoff', async () => {
      await go('appt');
      await page.locator('#full-name').fill('Alex Patient');
      await page.locator('#phone').fill('+91 98765 43210');
      await page.locator('#speciality').selectOption('cardiology-2');
      await page.locator('#preferred-doctor').selectOption('dr-kabir-sethi');
      await page.locator('#preferred-date').fill(await page.locator('#preferred-date').getAttribute('min'));
      const note = '<img src=x onerror=alert(1)> & a question';
      await page.locator('#note').fill(note);
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('[data-review] img').count(), 0);
      assert.match(await page.locator('[data-review-details]').innerText(), /Dr\. Kabir Sethi/);
      const handoff = new URL(await page.locator('[data-wa-send]').getAttribute('href'));
      assert.equal(handoff.hostname, 'wa.me');
      assert.equal(handoff.pathname, `/${WHATSAPP}`);
      assert(handoff.searchParams.get('text').includes(note));
      assert(handoff.searchParams.get('text').includes('Cardiology'));
      assert(!page.url().includes('Alex'));
      await page.locator('[data-edit-request]').click();
      assert.equal(await page.locator('[data-review]').isVisible(), false);
      assert.equal(await page.locator('#full-name').inputValue(), 'Alex Patient');
      await page.locator('[data-planner] button[type=submit]').click();
      await page.locator('#phone').fill('123');
      assert.equal(await page.locator('[data-review]').isVisible(), false);
      assert.equal(await page.locator('[data-wa-send]').getAttribute('href'), null);
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('#phone').getAttribute('aria-invalid'), 'true');
    });

    await check('booking cards reject invalid inputs and recover from blocked popups', async () => {
      await go('');
      await page.evaluate(() => { window.open = url => { window.testHandoff = url; return null; }; });
      await page.locator('#bk-name').fill('Test Patient');
      await page.locator('#bk-phone').fill('abc9876543210');
      await page.locator('#bk-speciality').selectOption({ label: 'Cardiology' });
      await page.locator('[data-wa-form] button[type=submit]').click();
      assert.equal(await page.locator('#bk-phone').getAttribute('aria-invalid'), 'true');
      await page.locator('#bk-phone').fill('+91 9876543210');
      await page.locator('[data-wa-form] button[type=submit]').click();
      assert.equal(await page.locator('[data-wa-status]').isVisible(), true);
      const link = await page.locator('[data-wa-continue]').getAttribute('href');
      assert.equal(link, await page.evaluate(() => window.testHandoff));
      assert.match(await page.locator('[data-wa-status]').innerText(), /confirm/i);
      assert(!/opened|sent successfully/i.test(await page.locator('[data-wa-status]').innerText()));
      await page.locator('#bk-name').fill('Changed Patient');
      assert.equal(await page.locator('[data-wa-status]').isVisible(), false);
      assert.equal(await page.locator('[data-wa-continue]').getAttribute('href'), null);
    });

    await check('past dates are rejected and the India date is refreshed at submission', async () => {
      await go('appt');
      await page.locator('#full-name').fill('Test Patient');
      await page.locator('#phone').fill('9876543210');
      await page.locator('#speciality').selectOption('cardiology-2');
      await page.locator('#preferred-date').fill('2000-01-01');
      await page.locator('[data-planner] button[type=submit]').click();
      assert.match(await page.locator('#preferred-date-error').innerText(), /today|future/i);
      await page.clock.install({ time: new Date('2030-01-01T18:29:00Z') });
      await go('appt');
      await page.locator('#full-name').fill('Test Patient');
      await page.locator('#phone').fill('9876543210');
      await page.locator('#speciality').selectOption('cardiology-2');
      await page.locator('#preferred-date').fill('2030-01-01');
      await page.clock.setSystemTime(new Date('2030-01-01T18:31:00Z'));
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('#preferred-date').getAttribute('min'), '2030-01-02');
      assert.equal(await page.locator('#preferred-date').getAttribute('aria-invalid'), 'true');
    });

    await check('international contact and booking routes accept country codes', async () => {
      await go('contact');
      await page.locator('#full-name').fill('International Visitor');
      await page.locator('#phone').fill('+44 (20) 7946-0123');
      await page.locator('#enquiry-type').selectOption('General enquiry');
      await page.locator('[data-planner] button[type=submit]').click();
      assert.equal(await page.locator('[data-review]').isVisible(), true);
      assert(new URL(await page.locator('[data-wa-send]').getAttribute('href')).searchParams.get('text').includes('General enquiry'));
      await go('internationl-patient');
      await page.evaluate(() => { window.open = () => null; });
      await page.locator('#bk-name').fill('International Visitor');
      await page.locator('#bk-phone').fill('+44 (20) 7946-0123');
      await page.locator('#bk-speciality').selectOption('Not sure, please advise');
      await page.locator('[data-wa-form] button[type=submit]').click();
      assert.equal(await page.locator('[data-wa-status]').isVisible(), true);
    });

    await check('mobile navigation fits, dismisses and works repeatedly', async () => {
      for (const [width, height] of [[390, 844], [320, 568]]) {
        await page.setViewportSize({ width, height });
        await go('');
        await page.locator('.menu-toggle').click();
        assert.equal(await page.locator('.menu-toggle').getAttribute('aria-label'), 'Close menu');
        const bounds = await page.locator('#site-navigation').boundingBox();
        assert(bounds.y + bounds.height <= height - 74, 'Menu should fit above the patient action bar');
        assert(await page.locator('#site-navigation').evaluate(el => el.scrollWidth <= el.clientWidth), 'Menu items must not wrap into offscreen columns');
        await page.locator('#site-navigation summary').filter({ hasText: 'Specialities' }).click();
        assert(await page.locator('#site-navigation').evaluate(el => el.scrollWidth <= el.clientWidth), 'Expanded specialties must fit the menu width');
        const contact = page.locator('#site-navigation').getByRole('link', { name: 'Contact', exact: true });
        await contact.scrollIntoViewIfNeeded();
        const contactBox = await contact.boundingBox();
        assert(contactBox.x >= 0 && contactBox.x + contactBox.width <= width);
        await page.keyboard.press('Escape');
        await page.locator('.nav-group summary').first().click();
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.nav-group').first().getAttribute('open'), null);
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
        assert.equal(await page.locator('.menu-toggle').evaluate(el => el === document.activeElement), true);
        await page.locator('.menu-toggle').click();
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.waitForFunction(() => document.querySelector('.menu-toggle').getAttribute('aria-expanded') === 'false');
        assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
      }
    });

    await check('section destinations clear the sticky header; key pages do not overflow', async () => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await go('cardiology-2');
      await page.locator('a[href="#department-services"]').click();
      const target = await page.locator('#department-services').boundingBox();
      const header = await page.locator('.site-header').boundingBox();
      assert(target.y >= header.y + header.height, 'Section heading must remain visible');
      for (const [width, height] of [[1440,900], [1024,768], [768,1024], [390,844], [320,568]]) {
        await page.setViewportSize({ width, height });
        for (const slug of ['', 'find-a-doctor', 'appt', 'key-management', 'health-packages']) {
          await go(slug);
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${slug} overflows at ${width}px`);
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      await go('appt');
      await page.screenshot({ path: path.join(output, 'planner-mobile-after.png'), fullPage: true });
    });

    await check('touch navigation reaches the final menu item', async () => {
      const touch = await browser.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
      const phone = await touch.newPage();
      await phone.goto('http://127.0.0.1:4173/');
      await phone.locator('.menu-toggle').tap();
      await phone.locator('#site-navigation summary').filter({ hasText: 'Specialities' }).tap();
      await phone.locator('#site-navigation').getByRole('link', { name: 'Contact', exact: true }).tap();
      await phone.waitForURL('**/contact/index.html');
      assert.equal(await phone.locator('[data-planner]').count(), 1);
      await touch.close();
    });

    await check('booking button text has sufficient contrast', async () => {
      await go('');
      const contrast = await page.locator('[data-wa-form] button[type=submit]').evaluate(button => {
        const style = getComputedStyle(button);
        const luminance = color => {
          const channels = color.match(/[\d.]+/g).slice(0, 3).map(Number).map(value => {
            const channel = value / 255;
            return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
          });
          return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
        };
        const values = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
        return (values[0] + .05) / (values[1] + .05);
      });
      assert(contrast >= 4.5, `Booking button contrast is ${contrast.toFixed(2)}:1; expected at least 4.5:1`);
    });

    await check('essential content and telephone routes work without JavaScript', async () => {
      const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
      const fallback = await noJS.newPage();
      await fallback.goto('http://127.0.0.1:4173/all-doctor/index.html');
      assert.equal(await fallback.locator('[data-doctor]:visible').count(), 5);
      assert(await fallback.locator('a[href="tel:+911142999999"]:visible').count() > 0);
      await fallback.goto('http://127.0.0.1:4173/appt/index.html');
      assert.equal(await fallback.locator('[data-planner] button[type=submit]').isDisabled(), true);
      await noJS.close();
    });
    await check('no browser script errors in the exercised paths', async () => assert.deepEqual(errors, []));
  }
} finally {
  await browser.close();
}
if (failures) process.exitCode = 1;
