/* ILCHAMUS site scripts (vanilla JS, no dependencies except Bootstrap's bundle) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Year in footer
  $$('#yr, .js-year').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  // Sticky header and scroll-to-top button
  var hw = $('.header-nav-wrapper'), sh = $('.sticky-height'), top = $('.header-top'), st = $('.scroll-top');
  function onScroll() {
    var y = window.pageYOffset;
    if (hw) {
      var on = y > (top ? top.offsetHeight : 0) + 200;
      hw.classList.toggle('scroll-on', on);
      if (sh) sh.style.height = on ? hw.offsetHeight + 'px' : '0';
    }
    if (st) st.classList.toggle('show', y > 300);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (st) {
    st.setAttribute('role', 'button'); st.setAttribute('tabindex', '0'); st.setAttribute('aria-label', 'Back to top');
    var up = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    st.addEventListener('click', up);
    st.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); up(); } });
  }

  // Mobile menu (Bootstrap offcanvas)
  var oc = $('.offcanvas-nav'), btn = $('.offcanvas-nav-btn');
  if (oc && btn && window.bootstrap) {
    var inst = window.bootstrap.Offcanvas.getOrCreateInstance(oc, { scroll: true });
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu');
    btn.addEventListener('click', function () { inst.toggle(); });
    oc.addEventListener('shown.bs.offcanvas', function () { btn.setAttribute('aria-expanded', 'true'); });
    oc.addEventListener('hidden.bs.offcanvas', function () { btn.setAttribute('aria-expanded', 'false'); });
    $$('a[href]', oc).forEach(function (a) { a.addEventListener('click', function () { inst.hide(); }); });
  }

  // Forms: validation plus optional sending.
  // To send real messages, add data-endpoint="https://formspree.io/f/YOUR_ID" to the form tag.
  var EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  $$('form.js-form').forEach(function (f) {
    var msg = $('.form-msg', f);
    if (!msg) { msg = document.createElement('p'); msg.className = 'form-msg'; msg.setAttribute('role', 'status'); f.appendChild(msg); }
    f.setAttribute('novalidate', '');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = 0;
      $$('input, textarea', f).forEach(function (i) {
        var v = i.value.trim();
        var err = (i.required && !v) || (i.type === 'email' && v && !EMAIL.test(v));
        i.classList.toggle('is-invalid', !!err);
        i.setAttribute('aria-invalid', err ? 'true' : 'false');
        if (err) bad++;
      });
      if (bad) { msg.className = 'form-msg err'; msg.textContent = 'Please complete the highlighted fields with valid details.'; var first = $('.is-invalid', f); if (first) first.focus(); return; }
      var ep = f.getAttribute('data-endpoint');
      if (!ep) { msg.className = 'form-msg ok'; msg.textContent = f.getAttribute('data-ok') || 'Thank you. Your message has been recorded (demo only, nothing was sent).'; f.reset(); return; }
      msg.className = 'form-msg'; msg.textContent = 'Sending...';
      fetch(ep, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(); msg.className = 'form-msg ok'; msg.textContent = 'Thank you. Your message has been sent.'; f.reset(); })
        .catch(function () { msg.className = 'form-msg err'; msg.textContent = 'Sorry, we could not send your message. Please call or email us instead.'; });
    });
  });

  // Gallery filter and viewer
  var fb = $$('.gallery-filters button'), tiles = $$('.gallery-tile');
  fb.forEach(function (b) {
    b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false');
    b.addEventListener('click', function () {
      fb.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      tiles.forEach(function (t) { var col = t.closest('[class*="col-"]') || t; col.hidden = b.dataset.f !== 'All' && t.dataset.cat !== b.dataset.f; });
    });
  });
  if (tiles.length && window.HTMLDialogElement) {
    var dlg = document.createElement('dialog'); dlg.className = 'gallery-dialog'; dlg.setAttribute('aria-label', 'Photo viewer');
    dlg.innerHTML = '<button type="button" class="btn btn-primary btn-sm float-end mb-2" aria-label="Close viewer">Close</button><div class="gd-body"></div>';
    document.body.appendChild(dlg);
    var show = function (t) { $('.gd-body', dlg).innerHTML = t.innerHTML; dlg.showModal(); };
    tiles.forEach(function (t) {
      t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button');
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(t); } });
    });
    $('button', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }
})();
