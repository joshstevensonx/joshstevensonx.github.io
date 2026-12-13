/* Nexora Baseline — progressive enhancement for the preview site. No dependencies. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || d).querySelectorAll(s)); }

  /* Theme */
  var THEMES = ['light', 'dark', 'ember', 'noir', 'mono'];
  var saved = store('nb-theme');
  var initial = THEMES.indexOf(saved) > -1 ? saved : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);
  $$('[data-theme-select]').forEach(function (sel) {
    sel.value = initial;
    sel.addEventListener('change', function () {
      root.setAttribute('data-theme', sel.value); store('nb-theme', sel.value);
      $$('[data-theme-select]').forEach(function (o) { o.value = sel.value; });
    });
  });

  /* Global nav flyouts: click/Enter + hover intent on pointer devices, Esc closes */
  $$('[data-flyout]').forEach(function (btn) {
    var panel = d.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    var timer;
    function open() { $$('[data-flyout]').forEach(function (b) { if (b !== btn) close.call(b); }); btn.setAttribute('aria-expanded', 'true'); panel.hidden = false; }
    function close() { var p = d.getElementById(this.getAttribute('aria-controls')); this.setAttribute('aria-expanded', 'false'); if (p) p.hidden = true; }
    btn.addEventListener('click', function () { btn.getAttribute('aria-expanded') === 'true' ? close.call(btn) : open(); });
    if (window.matchMedia('(hover: hover)').matches) {
      btn.addEventListener('mouseenter', function () { clearTimeout(timer); timer = setTimeout(open, 150); });
      btn.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(function () { if (!panel.matches(':hover')) close.call(btn); }, 300); });
      panel.addEventListener('mouseleave', function () { timer = setTimeout(function () { close.call(btn); }, 300); });
      panel.addEventListener('mouseenter', function () { clearTimeout(timer); });
    }
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { close.call(btn); btn.focus(); } });
    panel.addEventListener('focusout', function (e) { if (!panel.contains(e.relatedTarget) && e.relatedTarget !== btn) close.call(btn); });
  });

  /* Mobile menu sheet with focus trap */
  $$('[data-menu-open]').forEach(function (btn) {
    var sheet = d.getElementById(btn.getAttribute('aria-controls'));
    var closeBtn = $('[data-menu-close]', sheet);
    function focusables() { return $$('a, button, select, input', sheet).filter(function (el) { return !el.disabled; }); }
    function open() { sheet.hidden = false; btn.setAttribute('aria-expanded', 'true'); d.body.style.overflow = 'hidden'; closeBtn.focus(); }
    function close() { sheet.hidden = true; btn.setAttribute('aria-expanded', 'false'); d.body.style.overflow = ''; btn.focus(); }
    btn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { sheet.hidden = true; d.body.style.overflow = ''; }); });
    sheet.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { var f = focusables(), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
  });

  /* Local nav: shadow once stuck, scroll-spy */
  var sentinel = $('.lnav-sentinel'), lnav = $('.site-lnav');
  if (sentinel && lnav && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { lnav.classList.toggle('is-stuck', !es[0].isIntersecting); }, { rootMargin: '-48px 0px 0px 0px' }).observe(sentinel);
    var links = $$('a[href^="#"]', lnav).filter(function (a) { return !a.classList.contains('nb-btn'); });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id ? 'true' : 'false'); }); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(function (a) { var t = d.getElementById(a.getAttribute('href').slice(1)); if (t) spy.observe(t); });
  }

  /* Reveal on scroll */
  if ('IntersectionObserver' in window && !reduce) {
    var rv = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); rv.unobserve(en.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    $$('.reveal').forEach(function (el) { rv.observe(el); });
  } else { $$('.reveal').forEach(function (el) { el.classList.add('is-visible'); }); }

  /* Scroll story: pin + swap */
  $$('[data-story]').forEach(function (story) {
    var media = $('.story__media', story);
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) media.setAttribute('data-step', en.target.getAttribute('data-step')); }); }, { rootMargin: '-45% 0px -45% 0px' });
    $$('.story__step', story).forEach(function (s) { io.observe(s); });
  });

  /* Accordions */
  $$('.nb-acc button[aria-controls]').forEach(function (b) {
    b.addEventListener('click', function () { var o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); var p = d.getElementById(b.getAttribute('aria-controls')); if (p) p.hidden = o; });
  });

  /* Tabs (APG: roving tabindex, arrows, Home/End) */
  $$('[role="tablist"]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function sel(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        var p = d.getElementById(t.getAttribute('aria-controls'));
        if (p && t.hasAttribute('data-own-panel')) p.hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(i); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length;
        if (e.key === 'ArrowRight') { e.preventDefault(); sel((i + 1) % n, true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); sel((i - 1 + n) % n, true); }
        if (e.key === 'Home') { e.preventDefault(); sel(0, true); }
        if (e.key === 'End') { e.preventDefault(); sel(n - 1, true); }
      });
    });
  });

  /* Carousels */
  $$('.nb-carousel').forEach(function (c) {
    var track = $('.nb-carousel__track', c), dots = $$('.nb-dot', c);
    function step() { var s = $('.nb-slide', track); return s ? s.offsetWidth + 16 : 300; }
    $$('[data-prev],[data-next]', c).forEach(function (b) {
      b.addEventListener('click', function () { track.scrollBy({ left: (b.hasAttribute('data-next') ? 1 : -1) * step(), behavior: reduce ? 'auto' : 'smooth' }); });
    });
    track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') track.scrollBy({ left: step() }); if (e.key === 'ArrowLeft') track.scrollBy({ left: -step() }); });
    track.addEventListener('scroll', function () { var i = Math.round(track.scrollLeft / step()); dots.forEach(function (dt, k) { dt.setAttribute('aria-current', k === i ? 'true' : 'false'); }); }, { passive: true });
  });

  /* Pricing billing toggle */
  $$('[data-billing]').forEach(function (wrap) {
    var live = $('[data-billing-live]', wrap);
    $$('input[name="bill"]', wrap).forEach(function (r) {
      r.addEventListener('change', function () {
        var yearly = r.value === 'yearly';
        $$('[data-monthly]', wrap).forEach(function (p) { p.firstChild.nodeValue = yearly ? p.getAttribute('data-yearly') : p.getAttribute('data-monthly'); });
        if (live) live.textContent = yearly ? 'Showing yearly prices, billed annually.' : 'Showing monthly prices.';
      });
    });
  });

  /* Quote estimator (Scooty-style formula: (base + distance) x size x express) */
  $$('.nb-est').forEach(function (f) {
    var km = $('input[type=range]', f), sz = $('select', f), ex = $('input[type=checkbox]', f);
    if (!km) return;
    var cur = f.getAttribute('data-currency') || 'NGN', loc = f.getAttribute('data-locale') || 'en-NG';
    var base = +(f.getAttribute('data-base') || 500), rate = +(f.getAttribute('data-rate') || 120);
    var fmt = new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 });
    var t; function calc() {
      var k = +km.value, s = +sz.value, e = ex && ex.checked ? 1.25 : 1, D = k * rate;
      $('#kmv', f).textContent = k; $('#b', f).textContent = fmt.format(base); $('#d', f).textContent = fmt.format(D);
      $('#m', f).textContent = '× ' + (s * e).toFixed(2);
      clearTimeout(t); var total = (base + D) * s * e; t = setTimeout(function () { $('#tot', f).textContent = fmt.format(total); }, 120);
    }
    [km, sz, ex].forEach(function (el) { if (el) el.addEventListener('input', calc); }); calc();
  });

  /* Filter chips + results count */
  $$('[data-filters]').forEach(function (g) {
    var count = d.getElementById(g.getAttribute('data-count'));
    $$('.nb-chip', g).forEach(function (c) {
      c.addEventListener('click', function () {
        c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
        var on = $$('.nb-chip[aria-pressed="true"]', g).length;
        if (count) count.textContent = Math.max(3, 48 - on * 11) + ' results';
      });
    });
  });

  /* Chat widget */
  $$('[data-chat]').forEach(function (dock) {
    var launcher = $('.nb-launcher', dock), panel = $('.nb-chat', dock), log = $('.nb-chat__log', dock), form = $('form', dock), input = $('input', form);
    function open() { panel.hidden = false; launcher.setAttribute('aria-expanded', 'true'); launcher.setAttribute('aria-label', 'Close chat'); input.focus(); }
    function close() { panel.hidden = true; launcher.setAttribute('aria-expanded', 'false'); launcher.setAttribute('aria-label', 'Open chat'); launcher.focus(); }
    launcher.addEventListener('click', function () { panel.hidden ? open() : close(); });
    $('[data-chat-close]', dock).addEventListener('click', close);
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    function add(who, html) { var m = d.createElement('div'); m.className = 'nb-msg nb-msg--' + who; m.innerHTML = '<span class="nb-sr">' + (who === 'me' ? 'You said:' : 'Assistant (AI) said:') + '</span>' + html; log.appendChild(m); log.scrollTop = log.scrollHeight; }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var v = input.value.trim(); if (!v) return;
      var safe = d.createElement('span'); safe.textContent = v; add('me', safe.innerHTML); input.value = '';
      setTimeout(function () { add('bot', 'This is a demo, so I can only point you to the help centre<sup><a href="#faq">1</a></sup>. Choose “Talk to a person” for a human.<div class="nb-chat__src">Sources: <a href="#faq">1 Frequently asked questions</a></div>'); }, reduce ? 0 : 600);
    });
    $$('[data-suggest]', dock).forEach(function (b) { b.addEventListener('click', function () { input.value = b.textContent; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); }); });
  });

  /* Cookie consent (demo: stores the choice locally only) */
  var consent = $('[data-consent]');
  if (consent) {
    if (!store('nb-consent')) consent.hidden = false;
    $$('[data-consent-choice]', consent).forEach(function (b) { b.addEventListener('click', function () { store('nb-consent', b.getAttribute('data-consent-choice')); consent.hidden = true; toast('Cookie choice saved: ' + b.textContent.toLowerCase() + '.'); }); });
    $$('[data-consent-open]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); consent.hidden = false; $('button', consent).focus(); }); });
  }

  /* Toast */
  var toastEl = $('.toast'), tt;
  function toast(msg) { if (!toastEl) return; toastEl.textContent = msg; toastEl.hidden = false; clearTimeout(tt); tt = setTimeout(function () { toastEl.hidden = true; }, 5000); }
  $$('[data-toast]').forEach(function (b) { b.addEventListener('click', function () { toast(b.getAttribute('data-toast')); }); });
  if (toastEl) { toastEl.addEventListener('mouseenter', function () { clearTimeout(tt); }); toastEl.addEventListener('mouseleave', function () { tt = setTimeout(function () { toastEl.hidden = true; }, 2000); }); }

  /* Demo forms: GOV.UK-style error summary */
  $$('form[data-validate]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var errs = [], sum = $('.nb-summary', f), list = $('ul', sum);
      $$('[data-required]', f).forEach(function (inp) {
        var field = inp.closest('.nb-field'), msg = $('.nb-error', field), bad = !inp.value.trim() || (inp.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value));
        inp.setAttribute('aria-invalid', String(bad)); msg.hidden = !bad;
        if (bad) errs.push('<li><a href="#' + inp.id + '">' + msg.getAttribute('data-msg') + '</a></li>');
      });
      if (errs.length) { list.innerHTML = errs.join(''); sum.hidden = false; sum.focus(); $$('a', sum).forEach(function (a) { a.addEventListener('click', function (ev) { ev.preventDefault(); d.getElementById(a.getAttribute('href').slice(1)).focus(); }); }); }
      else { sum.hidden = true; f.hidden = true; var ok = d.getElementById(f.getAttribute('data-success')); if (ok) { ok.hidden = false; ok.focus(); } }
    });
  });

  /* Modal (native dialog) */
  $$('[data-modal-open]').forEach(function (b) {
    var dlg = d.getElementById(b.getAttribute('data-modal-open'));
    b.addEventListener('click', function () { dlg.showModal(); });
    $$('[data-modal-close]', dlg).forEach(function (c) { c.addEventListener('click', function () { dlg.close(); b.focus(); }); });
  });

  /* Motion demo */
  $$('[data-motion]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dot = d.getElementById(b.getAttribute('data-motion'));
      dot.style.transition = 'none'; dot.style.transform = 'translateX(0)';
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        dot.style.transition = reduce ? 'none' : 'transform ' + b.getAttribute('data-dur') + ' ' + getComputedStyle(root).getPropertyValue(b.getAttribute('data-ease')).trim();
        dot.style.transform = 'translateX(' + (dot.parentNode.offsetWidth - 20) + 'px)';
      }); });
    });
  });
})();
