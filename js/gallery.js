/* ============================================================
   gallery.js — masonry lightbox with prev/next + keyboard nav
   ============================================================ */
(function () {
  'use strict';

  const items = Array.from(document.querySelectorAll('.masonry-item'));
  const lightbox = document.getElementById('lightbox');
  if (!items.length || !lightbox) return;

  const content = lightbox.querySelector('.lightbox-content');
  const caption = lightbox.querySelector('.lightbox-caption');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');

  let current = -1;

  function render(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    const visual = item.querySelector('img, svg');
    const cap = item.querySelector('.cap');

    content.innerHTML = '';
    if (visual) {
      const clone = visual.cloneNode(true);
      clone.removeAttribute('loading');
      content.appendChild(clone);
    }
    caption.textContent = cap ? cap.textContent : '';
  }

  function open(index) {
    render(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => open(i));
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', 'Open image in lightbox');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(i);
      }
    });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', (e) => { e.stopPropagation(); render(current - 1); });
  btnNext.addEventListener('click', (e) => { e.stopPropagation(); render(current + 1); });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') render(current - 1);
    if (e.key === 'ArrowRight') render(current + 1);
  });
})();
