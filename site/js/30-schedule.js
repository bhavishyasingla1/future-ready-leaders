(function () {
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function render() {
    var F = window.FRL, root = document.getElementById('frl-cohorts');
    if (!F || !root || !Array.isArray(F.cohorts) || !F.cohorts.length) return;
    var cap = F.seatCap;
    var first = -1;
    F.cohorts.forEach(function (c, i) { if (first === -1 && cap - c.taken > 0) first = i; });
    function seatsText(left, full) {
      if (F.draft) return '[X] of ' + F.ph(cap) + ' seats left';
      return full ? 'No seats left' : left <= 5 ? 'Only ' + left + ' seat' + (left === 1 ? '' : 's') + ' left' : left + ' of ' + cap + ' seats left';
    }
    function waBtn(c, i, cls, label) {
      var next = F.cohorts.slice(i + 1).filter(function (x) { return x.taken < cap; })[0];
      var msg = "Hi, please add me to the waitlist for the " + c.month + " Future Ready Leaders cohort" + (next ? " (or " + next.month + " if it opens first)" : "");
      return '<a class="btn ' + cls + '" href="#" data-wa="' + esc(msg) + '" aria-label="Join the waitlist for ' + esc(c.month) + '">' + label + '</a>';
    }
    // Spec: next 3 months side by side. First open month = purple border + "Filling fast";
    // later months = "Reserve for [Month]"; a full month greys out with "Cohort full" + "Join Waitlist".
    function card(c, i) {
      var left = Math.max(cap - c.taken, 0), full = left === 0, featured = i === first;
      var pct = Math.min(100, Math.round((c.taken / cap) * 100));
      var low = !full && left <= 5 ? ' frl-cohort__seats--low' : '';
      var cls = 'frl-cohort' + (featured ? ' frl-cohort--featured' : '') + (full ? ' frl-cohort--full' : '');
      var tag = full ? '<span class="frl-cohort__tag frl-cohort__tag--full">Cohort Full</span>'
        : featured ? '<span class="frl-cohort__tag">Filling Fast</span>' : '';
      var btn = full ? waBtn(c, i, 'btn--secondary', 'Join Waitlist')
        : featured ? '<a class="btn btn--primary" href="#reserve" data-cohort="' + esc(c.month) + '">Reserve Your Seat</a>'
        : '<a class="btn btn--secondary" href="#reserve" data-cohort="' + esc(c.month) + '">Reserve for ' + esc(c.month.split(' ')[0]) + '</a>';
      return '<article class="' + cls + '">' + tag +
        '<h3 class="frl-cohort__month">' + esc(c.month) + '</h3>' +
        '<dl class="frl-cohort__sessions"><div><dt>Session 1</dt><dd>' + esc(F.when(c, c.s1)) + '</dd></div><div><dt>Session 2</dt><dd>' + esc(F.when(c, c.s2)) + '</dd></div></dl>' +
        '<div class="frl-cohort__bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
        '<p class="frl-cohort__seats' + low + '">' + seatsText(left, full) + '</p>' + btn + '</article>';
    }
    var html = '';
    F.cohorts.slice(0, 3).forEach(function (c, i) { html += card(c, i); });
    root.innerHTML = html;
    root.querySelectorAll('[data-wa]').forEach(function (el) {
      el.href = F.waLink(el.dataset.wa); el.target = '_blank'; el.rel = 'noopener';
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
