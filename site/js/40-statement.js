/* Statement section: words light up one by one as the line scrolls through the middle of the screen. */
(function () {
  var el = document.querySelector('[data-words]');
  if (!el) return;
  var words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(function (w) { return '<span class="w">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>'; }).join(' ');
  var spans = el.querySelectorAll('.w');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { spans.forEach(function (s) { s.classList.add('on'); }); return; }
  var ticking = false;
  function update() {
    ticking = false;
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    // 0 when the block's top reaches 85% of the screen, 1 when its bottom reaches 45%
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
    var n = Math.round(Math.max(0, Math.min(1, p)) * spans.length);
    spans.forEach(function (s, i) { s.classList.toggle('on', i < n); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();
