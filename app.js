/* AFNAAN Institute — page behaviour.
   Five small pieces: the theme switch, scroll reveal, the mobile menu, the FAQ
   accordion and the story-layout switch. No dependencies, no build step. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Theme ─────────────────────────────────────────────────────────────
     The inline script in <head> has already resolved light/dark onto
     documentElement before first paint; this only handles changing it. */
  (function theme() {
    var KEY = 'afnaan.theme';
    var root = document.documentElement;
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;

    var media = window.matchMedia('(prefers-color-scheme: dark)');

    function sync(mode) {
      root.setAttribute('data-theme', mode);
      var dark = mode === 'dark';
      btn.setAttribute('aria-pressed', String(dark));
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      sync(next);
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
    });

    // Follow the OS only while the visitor has not made an explicit choice.
    media.addEventListener('change', function (e) {
      var saved;
      try { saved = localStorage.getItem(KEY); } catch (err) { saved = null; }
      if (saved !== 'light' && saved !== 'dark') sync(e.matches ? 'dark' : 'light');
    });

    sync(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  })();

  /* ── Scroll reveal ─────────────────────────────────────────────────────
     Arming is done in JS so that with scripting off — or with the observer
     unavailable — the content is simply visible rather than stuck at zero
     opacity. */
  (function reveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    els.forEach(function (el) { el.classList.add('is-armed'); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    // Elements inside the hidden story variant stay observed; the observer
    // fires for them the moment that variant is shown.
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ── Mobile menu ───────────────────────────────────────────────────── */
  (function menu() {
    var toggle = document.querySelector('.nav-toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      links.setAttribute('data-open', String(open));
    }

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });

    // Leaving the collapsed breakpoint must not strand data-open="true".
    window.matchMedia('(max-width: 900px)').addEventListener('change', function (e) {
      if (!e.matches) setOpen(false);
    });
  })();

  /* ── FAQ accordion — one panel open at a time ──────────────────────── */
  (function faq() {
    var root = document.querySelector('[data-faq]');
    if (!root) return;

    var items = Array.prototype.slice.call(root.querySelectorAll('.faq__item'));

    function close(item) {
      item.classList.remove('is-open');
      var btn = item.querySelector('.faq__q');
      btn.setAttribute('aria-expanded', 'false');
      item.querySelector('.faq__sign').textContent = '+';
    }

    items.forEach(function (item) {
      item.querySelector('.faq__q').addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');
        items.forEach(close);
        if (wasOpen) return;
        item.classList.add('is-open');
        item.querySelector('.faq__q').setAttribute('aria-expanded', 'true');
        item.querySelector('.faq__sign').textContent = '–';
      });
    });
  })();

  /* ── Story section: layout A (verse first) / B (side by side) ──────── */
  (function storyVariant() {
    var panels = Array.prototype.slice.call(document.querySelectorAll('.story-variant'));
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-pick]'));
    if (!panels.length || !buttons.length) return;

    var STORE_KEY = 'afnaan.storyVariant';

    function apply(variant) {
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-variant') !== variant; });
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-pick') === variant));
      });
      try { localStorage.setItem(STORE_KEY, variant); } catch (e) { /* private mode */ }
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-pick')); });
    });

    var saved;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) { saved = null; }
    apply(saved === 'B' ? 'B' : 'A');
  })();

})();
