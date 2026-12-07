/*
 * Registration modal, help desk and brochure buttons.
 * DRAFT: the form does not send data anywhere yet. On submit it hands the details to
 * WhatsApp so the team can confirm the seat and share a Razorpay link.
 * Wire it to Razorpay / a backend before launch (see docs/spec.md, Build checklist).
 */
(function () {
  const F = window.FRL;
  const modal = document.getElementById('payment-modal');
  const form = document.querySelector('[data-register-form]');
  const cohortSelect = document.getElementById('reg-cohort');
  const message = document.querySelector('[data-register-message]');
  let lastTrigger = null;
  const behind = () => [document.getElementById('main'), document.getElementById('nav'), document.querySelector('.footer'), document.getElementById('helpdesk'), document.querySelector('.frl-skip')].filter(Boolean);
  const setInert = (on) => behind().forEach((el) => { el.inert = on; });
  const phone = form.querySelector('[name="phone"]');
  // Accept +91 / 0 prefixes and spaces; validate a 10-digit Indian mobile
  phone.addEventListener('input', () => phone.setCustomValidity(''));

  // Cohort options: full cohorts are offered as waitlist
  F.cohorts.forEach((c) => {
    const left = F.seatCap - c.taken;
    const opt = document.createElement('option');
    opt.value = c.month;
    opt.textContent = F.draft ? c.month : left > 0 ? `${c.month} (${left} seats left)` : `${c.month} (full, join waitlist)`;
    cohortSelect.appendChild(opt);
  });
  cohortSelect.value = F.nextOpen.month;

  const open = (trigger) => {
    lastTrigger = trigger;
    if (trigger?.dataset.cohort) cohortSelect.value = trigger.dataset.cohort;
    message.textContent = '';
    modal.hidden = false;
    setInert(true);
    document.body.classList.add('payment-modal-open');
    document.getElementById('mobileMenu')?.classList.remove('active');
    document.body.classList.remove('mobile-menu-open');
    requestAnimationFrame(() => document.getElementById('reg-name')?.focus());
  };
  const close = () => {
    modal.hidden = true;
    setInert(false);
    document.body.classList.remove('payment-modal-open');
    lastTrigger?.focus();
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href="#reserve"], [data-reserve]');
    if (link) { e.preventDefault(); open(link); return; }
    if (e.target.closest('[data-payment-close]')) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const digits = phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(digits)) { phone.setCustomValidity('Enter a 10-digit mobile number'); phone.reportValidity(); return; }
    const d = Object.fromEntries(new FormData(form));
    d.phone = digits;
    d.name = d.name.trim();
    const text = [
      "Hi, I'd like to reserve a seat in Future Ready Leaders.",
      `Cohort: ${d.cohort}`,
      `Name: ${d.name} (${d.role})`,
      `School: ${d.school}, ${d.city}`,
      `WhatsApp: ${d.phone}`,
      `Email: ${d.email}`
    ].join('\n');
    message.dataset.tone = 'success';
    message.innerHTML = '';
    const p = document.createElement('span');
    p.textContent = `Thank you, ${d.name.split(' ')[0]}. Send your details on WhatsApp and we will confirm your ${d.cohort} seat with a secure payment link.`;
    const a = document.createElement('a');
    a.href = F.waLink(text);
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'btn btn--primary';
    a.style.marginTop = '12px';
    a.textContent = 'Send on WhatsApp';
    message.append(p, document.createElement('br'), a);
    a.focus();
  });

  // Brochure: PDF when available, otherwise ask on WhatsApp
  document.querySelectorAll('[data-brochure]').forEach((el) => {
    if (F.brochureUrl) { el.href = F.brochureUrl; el.target = '_blank'; el.rel = 'noopener'; }
    else el.href = F.waLink("Hi, please share the Future Ready Leaders brochure.");
  });

  // Help desk
  const card = document.getElementById('helpdeskCard');
  const fab = document.querySelector('.helpdesk__fab');
  document.querySelectorAll('[data-helpdesk-toggle]').forEach((b) =>
    b.addEventListener('click', () => {
      card.hidden = !card.hidden;
      fab.setAttribute('aria-expanded', String(!card.hidden));
    })
  );
})();
