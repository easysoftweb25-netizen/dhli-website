(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-navigation');
  const groups = [...document.querySelectorAll('[data-nav-group]')];
  const closeGroups = () => groups.forEach(group => { group.open = false; });
  function closeMenu() {
    toggle?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('is-open');
    closeGroups();
  }
  if (toggle && nav) {
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (!open) closeGroups();
    });
    matchMedia('(min-width: 1281px)').addEventListener('change', closeMenu);
  }
  groups.forEach(group => {
    group.querySelector('summary').addEventListener('click', () => {
      groups.filter(other => other !== group).forEach(other => { other.open = false; });
    });
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openGroup = groups.find(group => group.open);
    if (openGroup) {
      openGroup.open = false;
      openGroup.querySelector('summary').focus();
    } else if (toggle?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });

  const search = document.querySelector('#doctor-search');
  const department = document.querySelector('#department-filter');
  if (search && department) {
    const cards = [...document.querySelectorAll('[data-doctor]')];
    const resultCount = document.querySelector('#result-count');
    const empty = document.querySelector('#no-doctors');
    function filterDoctors() {
      const query = search.value.trim().toLocaleLowerCase();
      let count = 0;
      cards.forEach(card => {
        const matches = card.dataset.name.includes(query) && (!department.value || card.dataset.department === department.value);
        card.hidden = !matches;
        if (matches) count++;
      });
      resultCount.textContent = `Showing ${count} ${count === 1 ? 'doctor' : 'doctors'}`;
      empty.hidden = count !== 0;
    }
    const params = new URLSearchParams(location.search);
    if (params.get('q')) search.value = params.get('q');
    if ([...department.options].some(option => option.value && option.value === params.get('dept'))) department.value = params.get('dept');
    if (search.value || department.value) filterDoctors();
    search.addEventListener('input', filterDoctors);
    department.addEventListener('change', filterDoctors);
    document.querySelector('[data-reset]').addEventListener('click', () => {
      search.value = '';
      department.value = '';
      filterDoctors();
      search.focus();
    });
  }

  // Use the hospital's calendar date even when a visitor is in another time zone.
  const todayInIndia = () => {
    const parts = new Intl.DateTimeFormat('en', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    const part = type => parts.find(p => p.type === type).value;
    return `${part('year')}-${part('month')}-${part('day')}`;
  };
  // WhatsApp booking: the site never sends data; it opens WhatsApp with a prefilled message.
  const openWhatsApp = (number, lines) => window.open(`https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  const indianMobile = value => {
    const digits = value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
    return /^[6-9]\d{9}$/.test(digits) ? digits : '';
  };
  document.querySelectorAll('[data-wa-form]').forEach(booking => {
    const {name, phone, speciality, date} = booking.elements;
    date.min = todayInIndia();
    phone.addEventListener('input', () => phone.setCustomValidity(''));
    date.addEventListener('input', () => date.setCustomValidity(''));
    booking.addEventListener('submit', event => {
      event.preventDefault();
      const mobile = indianMobile(phone.value);
      phone.setCustomValidity(mobile ? '' : 'Enter a 10-digit Indian mobile number.');
      date.setCustomValidity(date.value && date.value < todayInIndia() ? 'Choose today or a future date.' : '');
      name.value = name.value.trim();
      if (!booking.reportValidity()) return;
      const lines = ['Hello DHLI, I would like to book an appointment.', `Name: ${name.value}`, `Mobile: ${mobile}`, `Speciality: ${speciality.value}`];
      if (booking.dataset.doctor) lines.push(`Doctor: ${booking.dataset.doctor}`);
      if (date.value) lines.push(`Preferred date: ${date.value}`);
      openWhatsApp(booking.dataset.waNumber, lines);
      const status = booking.querySelector('[data-wa-status]');
      status.textContent = 'WhatsApp opened in a new tab. Press Send there to share your request with DHLI.';
      status.hidden = false;
    });
  });

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const counter = entry.target, end = Number(counter.dataset.count), start = performance.now();
      const step = now => {
        const t = Math.min((now - start) / 1400, 1);
        counter.textContent = Math.round(end * (1 - (1 - t) ** 3)).toLocaleString('en-IN');
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), {threshold: .4});
    counters.forEach(counter => observer.observe(counter));
  }

  const form = document.querySelector('[data-planner]');
  if (form) {
    const date = form.querySelector('[type="date"]');
    if (date) {
      date.min = todayInIndia();
      date.addEventListener('input', () => date.setCustomValidity(''));
    }
    form.querySelector('[type="submit"]').disabled = false;
    const review = document.querySelector('[data-review]');
    form.addEventListener('input', () => { review.hidden = true; });
    form.addEventListener('change', () => { review.hidden = true; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (date) {
        date.min = todayInIndia();
        date.setCustomValidity(date.value && date.value < date.min ? 'Choose today or a future date.' : '');
      }
      const name = form.querySelector('#full-name');
      name.value = name.value.trim();
      const phone = form.querySelector('#phone');
      phone.setCustomValidity(phone.value.replace(/\D/g, '').length < 7 ? 'Enter a phone number with at least 7 digits.' : '');
      if (!form.reportValidity()) return;
      const details = document.querySelector('[data-review-details]');
      details.replaceChildren();
      form.querySelectorAll('[data-field]').forEach(field => {
        if (!field.value.trim()) return;
        const term = document.createElement('dt');
        term.textContent = field.labels[0].textContent;
        const value = document.createElement('dd');
        value.textContent = field.value;
        details.append(term, value);
      });
      review.hidden = false;
      review.focus({preventScroll:true});
      review.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    });
    form.querySelector('#phone').addEventListener('input', event => event.target.setCustomValidity(''));
    const send = review.querySelector('[data-wa-send]');
    send.addEventListener('click', () => {
      const lines = ['Hello DHLI, here are my details:'];
      review.querySelectorAll('dt').forEach(term => lines.push(`${term.textContent}: ${term.nextElementSibling.textContent}`));
      openWhatsApp(send.dataset.waNumber, lines);
    });
  }
})();
