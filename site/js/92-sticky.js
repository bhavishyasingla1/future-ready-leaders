/* Sticky mobile CTA bar: shows after the hero, hides near the final CTA, the footer and while the form is open. */
(function () {
  const bar = document.getElementById('stickyCta');
  if (!bar || !('IntersectionObserver' in window)) return;
  const btn = document.getElementById('stickyCtaBtn');
  const month = window.FRL && window.FRL.nextOpen && window.FRL.nextOpen.month;
  if (month && btn) btn.dataset.cohort = month;

  const hero = document.getElementById('hero') || document.querySelector('main > section');
  const state = { heroPast: false, cta: false, footer: false };
  const modal = document.getElementById('payment-modal');
  const update = () => {
    const modalOpen = modal && !modal.hidden;
    const show = state.heroPast && !state.cta && !state.footer && !modalOpen;
    bar.classList.toggle('is-visible', show);
    document.body.classList.toggle('has-sticky-cta', show);
  };
  const watch = (el, fn) => {
    if (!el) return;
    new IntersectionObserver((entries) => { fn(entries[entries.length - 1]); update(); }).observe(el);
  };
  watch(hero, (e) => { state.heroPast = !e.isIntersecting && e.boundingClientRect.bottom <= 0; });
  watch(document.getElementById('reserve-cta'), (e) => { state.cta = e.isIntersecting; });
  watch(document.querySelector('.footer'), (e) => { state.footer = e.isIntersecting; });
  if (modal) new MutationObserver(update).observe(modal, { attributes: true, attributeFilter: ['hidden'] });
})();
