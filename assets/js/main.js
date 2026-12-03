(() => {
'use strict';
document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-navigation');
const groups = [...document.querySelectorAll('[data-nav-group]')];
const closeGroups = () => groups.forEach(group => { group.open = false; });
function menuSpace() {
  if (!nav.classList.contains('is-open')) return;
  const bottom = document.querySelector('.mobile-care-bar').offsetHeight;
  nav.style.maxHeight = `${Math.max(100, innerHeight - nav.getBoundingClientRect().top - bottom - 12)}px`;
}
function closeMenu() {
  if (nav.contains(document.activeElement) && toggle.offsetParent) toggle.focus();
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  nav.classList.remove('is-open');
  nav.style.maxHeight = '';
  closeGroups();
}
toggle.hidden = false;
toggle.addEventListener('click', () => {
  if (nav.classList.contains('is-open')) return closeMenu();
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Close menu');
  nav.classList.add('is-open');
  menuSpace();
});
matchMedia('(min-width: 1281px)').addEventListener('change', closeMenu);
const hover = matchMedia('(min-width:1281px) and (hover:hover) and (pointer:fine)');
groups.forEach(group => {
  let leave;
  group.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    clearTimeout(leave);
    if (!hover.matches || groups.some(other => other !== group && other.contains(document.activeElement))) return;
    groups.forEach(other => { other.open = other === group; });
  });
  group.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    leave = setTimeout(() => {
      if (hover.matches && !group.contains(document.activeElement)) group.open = false;
    }, 180);
  });
});
groups.forEach(group => group.querySelector('summary').addEventListener('click', () => {
  groups.filter(other => other !== group).forEach(other => { other.open = false; });
}));
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
for (const type of ['click', 'focusin']) document.addEventListener(type, event => {
  if (!header.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const group = groups.find(item => item.open);
  if (group) { group.open = false; group.querySelector('summary').focus(); }
  else if (nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
});
const measure = () => {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
};
measure();
if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header);
window.addEventListener('resize', menuSpace);

const search = document.querySelector('#doctor-search');
const department = document.querySelector('#department-filter');
if (search && department) {
  const normalize = value => value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const cards = [...document.querySelectorAll('[data-doctor]')];
  document.querySelector('[data-filters]').hidden = false;
  function filter(update = true) {
    const terms = normalize(search.value).split(' ').filter(Boolean);
    let count = 0;
    cards.forEach(card => {
      card.hidden = !terms.every(term => normalize(card.dataset.name).includes(term)) || !!department.value && card.dataset.department !== department.value;
      if (!card.hidden) count++;
    });
    document.querySelector('#result-count').textContent = `Showing ${count} ${count === 1 ? 'doctor' : 'doctors'}`;
    document.querySelector('#no-doctors').hidden = count !== 0;
    if (!update) return;
    const url = new URL(location.href);
    for (const [key, value] of [['q', search.value.trim()], ['dept', department.value]]) {
      if (value) url.searchParams.set(key, value); else url.searchParams.delete(key);
    }
    // file:// can disallow history updates.
    try { history.replaceState(null, '', url); } catch {}
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    department.value = [...department.options].some(o => o.value === params.get('dept')) ? params.get('dept') : '';
    filter(false);
  }
  restore();
  window.addEventListener('popstate', restore);
  window.addEventListener('pageshow', restore);
  document.querySelector('[data-filters]').addEventListener('input', () => filter());
  document.querySelectorAll('[data-reset]').forEach(button => button.addEventListener('click', () => {
    search.value = department.value = '';
    filter(); search.focus();
  }));
}

const specialty = document.querySelector('#speciality');
const doctor = document.querySelector('#preferred-doctor');
if (specialty && doctor) {
  const options = [...doctor.options].slice(1);
  function matchOptions() {
    options.forEach(option => { option.hidden = option.disabled = option.dataset.specialty !== specialty.value; });
    if (doctor.selectedOptions[0]?.disabled) doctor.value = '';
    doctor.disabled = !specialty.value || options.every(option => option.disabled);
    document.querySelector('[data-doctor-guidance]').textContent = !specialty.value ? 'Choose a specialty first.' : doctor.disabled ? 'No profile is listed. Ask our team for help.' : 'Choose a doctor or keep no preference.';
  }
  const params = new URLSearchParams(location.search);
  const selected = options.find(option => option.value === params.get('doctor'));
  const target = selected?.dataset.specialty || params.get('speciality');
  if ([...specialty.options].some(option => option.value === target)) specialty.value = target;
  matchOptions();
  if (selected) doctor.value = selected.value;
  specialty.addEventListener('change', matchOptions);
}

// Use the hospital's date for all visitors.
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
document.querySelectorAll('[data-wa-form], [data-planner]').forEach(form => {
  const planner = form.hasAttribute('data-planner');
  const international = planner || form.hasAttribute('data-international');
  const result = planner ? document.querySelector('[data-review]') : form.querySelector('[data-wa-status]');
  const handoff = result.querySelector(planner ? '[data-wa-send]' : '[data-wa-continue]');
  const fields = [...form.querySelectorAll('input, select, textarea')];
  const label = field => field.labels[0].firstChild.textContent.trim();
  const invalidate = () => { result.hidden = true; handoff.removeAttribute('href'); };
  function validate(field) {
    field.setCustomValidity('');
    if (field.autocomplete === 'name') {
      if (field.value.trim().length < 2) field.setCustomValidity('Enter a name of 2+ characters.');
    }
    if (field.type === 'tel') {
      const digits = field.value.replace(/\D/g, '');
      const valid = /^\+?[\d ()-]+$/.test(field.value.trim()) && (international ? digits.length >= 7 && digits.length <= 15 : /^(?:91|0)?[6-9]\d{9}$/.test(digits));
      if (!valid) field.setCustomValidity(international ? 'Enter 7-15 phone digits.' : 'Enter a valid 10-digit Indian mobile.');
    }
    if (field.type === 'date') {
      field.min = today();
      if (field.value && field.value < field.min) field.setCustomValidity('Choose today or a future date.');
    }
    const error = document.getElementById(`${field.id}-error`);
    const valid = field.checkValidity();
    error.textContent = valid ? '' : field.validationMessage;
    error.hidden = valid;
    if (valid) field.removeAttribute('aria-invalid'); else field.setAttribute('aria-invalid', 'true');
    return valid;
  }
  fields.forEach(field => {
    const error = document.createElement('p');
    error.id = `${field.id}-error`; error.className = 'field-error'; error.hidden = true;
    field.parentElement.append(error);
    field.setAttribute('aria-describedby', `${field.getAttribute('aria-describedby') || ''} ${error.id}`.trim());
    if (field.type === 'date') field.min = today();
    for (const type of ['input', 'change']) field.addEventListener(type, () => {
      invalidate();
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  });
  form.noValidate = true;
  form.querySelector('[type="submit"]').disabled = false;
  result.querySelector('[data-edit-request]')?.addEventListener('click', () => { invalidate(); fields[0].focus(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(field => !validate(field));
    if (invalid.length) { invalidate(); invalid[0].focus(); return; }
    const lines = [form.querySelector('#enquiry-type') ? 'Hello DHLI, enquiry request.' : 'Hello DHLI, appointment request.'];
    const details = result.querySelector('[data-review-details]');
    details?.replaceChildren();
    fields.forEach(field => {
      if (field.disabled || !field.value.trim()) return;
      const value = field.tagName === 'SELECT' ? field.selectedOptions[0].textContent : field.value.trim();
      lines.push(`${label(field)}: ${value}`);
      if (details) {
        const term = document.createElement('dt'), item = document.createElement('dd');
        term.textContent = label(field); item.textContent = value;
        details.append(term, item);
      }
    });
    handoff.href = `https://wa.me/${form.dataset.waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    result.hidden = false;
    if (planner) {
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' });
    } else window.open(handoff.href, '_blank', 'noopener,noreferrer');
  });
});

if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    const counter = entry.target, end = Number(counter.dataset.count), start = performance.now();
    const step = now => {
      const t = reduced.matches ? 1 : Math.min((now - start) / 1400, 1);
      counter.textContent = Math.round(end * (1 - (1 - t) ** 3)).toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  document.querySelectorAll('[data-count]').forEach(counter => observer.observe(counter));
}
})();
