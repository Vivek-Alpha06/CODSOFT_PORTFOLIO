/* ============================================================
   app.js — preloader, navbar behaviour, scroll-spy,
   mobile menu, back-to-top
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  function hidePreloader() {
    if (preloader) preloader.classList.add('hidden');
  }
  window.addEventListener('load', () => setTimeout(hidePreloader, 350));
  // safety: never trap the user behind the loader
  setTimeout(hidePreloader, 3500);

  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 30);
    backToTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (
      navLinks.classList.contains('open') &&
      !navLinks.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      navLinks.classList.remove('open');
      toggle.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---------- Scroll-spy: active link underline ---------- */
  const sections = document.querySelectorAll('section[id]');
  const linkMap = {};
  navLinks.querySelectorAll('a[href^="#"]').forEach((a) => {
    linkMap[a.getAttribute('href').slice(1)] = a;
  });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      Object.values(linkMap).forEach((a) => a.classList.remove('active'));
      if (linkMap[id]) linkMap[id].classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((s) => spy.observe(s));

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Toast helper ---------- */
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Discord: copy username to clipboard ---------- */
  document.querySelectorAll('[data-discord]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const username = el.dataset.discord;
      const done = () => showToast('Discord username copied: ' + username);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(username).then(done).catch(() => {
          showToast('Discord: ' + username);
        });
      } else {
        showToast('Discord: ' + username);
      }
    });
  });
})();
