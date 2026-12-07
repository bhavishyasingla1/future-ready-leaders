/*
 * Future Ready Leaders: the one place to edit cohort facts.
 * Everything marked PLACEHOLDER still needs confirming with Rohit sir before launch
 * (see docs/spec.md, "Before launch").
 *
 * Any element with data-frl="<key>" gets its text filled from here:
 *   next-month, next-seats-left, seat-cap, fee, session-hours, support-months, principals-trained
 */
window.FRL = {
  // While draft is true, every unconfirmed number shows in [brackets], as in the spec.
  // When Rohit sir confirms the details: fill them in below and set draft to false.
  draft: true,
  seatCap: 30,               // PLACEHOLDER: seats per cohort
  fee: '₹[X]',               // PLACEHOLDER: fee per leader, plus GST
  sessionHours: '[X]',       // PLACEHOLDER: hours per session
  supportMonths: 12,         // PLACEHOLDER: support period
  principalsTrained: '[X]',  // PLACEHOLDER: principals trained so far
  whatsapp: '918288863132',
  whatsappText: "Hi, I'm interested in Future Ready Leaders",
  email: 'info@codju.com',
  phoneDisplay: '+91 82888 63132',
  brochureUrl: '',           // PLACEHOLDER: principals' brochure PDF; empty = ask on WhatsApp
  // Dates follow the 2nd and 4th Saturday. confirmed: true = dates given by the team (Dec 2026:
  // 12 and 26 Dec, confirmed 3 Dec); the 11:00 AM time is still a PLACEHOLDER everywhere.
  cohorts: [
    { month: 'December 2026', s1: 'Sat, 12 Dec 2026, 11:00 AM', s2: 'Sat, 26 Dec 2026, 11:00 AM', taken: 0, confirmed: true },
    { month: 'January 2027',  s1: 'Sat, 9 Jan 2027, 11:00 AM',  s2: 'Sat, 23 Jan 2027, 11:00 AM', taken: 0 },
    { month: 'February 2027', s1: 'Sat, 13 Feb 2027, 11:00 AM', s2: 'Sat, 27 Feb 2027, 11:00 AM', taken: 0 }
  ]
};

(function () {
  const F = window.FRL;
  // [brackets] around anything not yet confirmed
  F.ph = (v) => (F.draft ? '[' + v + ']' : String(v));
  // A session line: confirmed cohorts show the date plainly and only the time in brackets
  F.when = (c, s) => {
    if (!F.draft) return s;
    if (!c.confirmed) return F.ph(s);
    const i = s.lastIndexOf(', ');
    return s.slice(0, i) + ', ' + F.ph(s.slice(i + 2));
  };
  const open = F.cohorts.find((c) => c.taken < F.seatCap) || F.cohorts[0];
  const values = {
    'next-month': open.month,
    'next-month-upper': open.month.toUpperCase(),
    'next-seats-left': F.draft ? '[X]' : String(Math.max(F.seatCap - open.taken, 0)),
    'seat-cap': F.ph(F.seatCap),
    'cert-month': F.draft ? '[Month Year]' : open.month,
    fee: F.fee,
    'session-hours': F.sessionHours,
    'support-months': F.ph(F.supportMonths),
    'principals-trained': F.principalsTrained
  };
  F.nextOpen = open;
  F.waLink = (text) => `https://wa.me/${F.whatsapp}?text=${encodeURIComponent(text || F.whatsappText)}`;
  const fill = () => {
    document.querySelectorAll('[data-frl]').forEach((el) => {
      const v = values[el.dataset.frl];
      if (v !== undefined) el.textContent = v;
    });
    // Seats meters fill to the share of seats already taken in the next open cohort
    document.querySelectorAll('[data-frl-bar]').forEach((el) => {
      el.style.width = Math.min(100, Math.round((open.taken / F.seatCap) * 100)) + '%';
    });
    document.querySelectorAll('[data-wa]').forEach((el) => {
      el.href = F.waLink(el.dataset.wa || undefined);
      el.target = '_blank';
      el.rel = 'noopener';
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
