/* ============================================================
   animations.js — scroll reveal, typing effect, counters,
   cursor glow, button ripple, 3D tilt, floating skill bubbles
   ============================================================ */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('[data-anim]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Typing animation on hero roles ---------- */
  const typedEl = document.querySelector('.hero-roles .typed');
  if (typedEl) {
    const roles = [
      'AI Developer',
      'Web3 Developer',
      'Stellar Soroban Developer',
      'Blockchain Builder'
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function typeLoop() {
      const word = roles[roleIdx];

      if (reduceMotion) {
        typedEl.textContent = roles.join(' • ');
        return;
      }

      if (!deleting) {
        charIdx++;
        typedEl.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
        setTimeout(typeLoop, 70);
      } else {
        charIdx--;
        typedEl.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(typeLoop, 350);
          return;
        }
        setTimeout(typeLoop, 38);
      }
    }
    setTimeout(typeLoop, 900);
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.counter-card .num');
  if (counters.length) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        counterIO.unobserve(el);

        const target = parseInt(el.dataset.count, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1600;
        const startTime = performance.now();

        function step(now) {
          const t = Math.min((now - startTime) / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (t < 1) requestAnimationFrame(step);
        }
        reduceMotion
          ? (el.textContent = target + suffix)
          : requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => counterIO.observe(c));
  }

  /* ---------- Cursor glow ---------- */
  const glow = document.getElementById('cursor-glow');
  if (glow && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    let gx = -500, gy = -500, tx = -500, ty = -500;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    (function glowLoop() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(glowLoop);
    })();
  }

  /* ---------- Button ripple ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || reduceMotion) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  /* ---------- 3D tilt on cards + hero photo ---------- */
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    const tiltEls = document.querySelectorAll('[data-tilt]');
    tiltEls.forEach((el) => {
      const strength = parseFloat(el.dataset.tilt) || 8;
      let raf = null;

      el.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          el.style.transform =
            'perspective(900px) rotateX(' + (-py * strength).toFixed(2) +
            'deg) rotateY(' + (px * strength).toFixed(2) + 'deg) translateY(-6px)';
          raf = null;
        });
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Floating skill bubbles ---------- */
  const field = document.querySelector('.bubble-field');
  if (field) {
    const SKILLS = [
      { name: 'HTML',       slug: 'html5',        color: 'E34F26' },
      { name: 'CSS',        slug: 'css',          color: '663399' },
      { name: 'JavaScript', slug: 'javascript',   color: 'F7DF1E' },
      { name: 'TypeScript', slug: 'typescript',   color: '3178C6' },
      { name: 'React',      slug: 'react',        color: '61DAFB' },
      { name: 'Node.js',    slug: 'nodedotjs',    color: '5FA04E' },
      { name: 'Python',     slug: 'python',       color: '3776AB' },
      { name: 'Rust',       slug: 'rust',         color: 'F74C00' },
      { name: 'Git',        slug: 'git',          color: 'F05032' },
      { name: 'GitHub',     slug: 'github',       color: 'FFFFFF' },
      { name: 'Docker',     slug: 'docker',       color: '2496ED' },
      { name: 'MongoDB',    slug: 'mongodb',      color: '47A248' },
      { name: 'PostgreSQL', slug: 'postgresql',   color: '4169E1' },
      { name: 'Firebase',   slug: 'firebase',     color: 'DD2C00' },
      { name: 'Stellar',    slug: 'stellar',      color: '7D00FF' },
      { name: 'Soroban',    slug: null,           abbr: 'So' },
      { name: 'OpenAI',     slug: 'openai',       color: 'FFFFFF' },
      { name: 'Claude',     slug: 'claude',       color: 'D97757' },
      { name: 'VS Code',    slug: null,           abbr: 'VS' },
      { name: 'Linux',      slug: 'linux',        color: 'FCC624' }
    ];

    const bubbles = [];

    function fieldSize() {
      return { w: field.clientWidth, h: field.clientHeight };
    }

    SKILLS.forEach((s, i) => {
      const el = document.createElement('div');
      el.className = 'skill-bubble';
      const size = 66 + Math.round(Math.random() * 26); // 66–92px
      el.style.width = el.style.height = size + 'px';
      el.style.fontSize = (size / 5.4) + 'px';

      if (s.slug) {
        const img = document.createElement('img');
        img.src = 'https://cdn.simpleicons.org/' + s.slug + '/' + (s.color || '3B82F6');
        img.alt = s.name;
        img.loading = 'lazy';
        img.onerror = function () {
          const fb = document.createElement('div');
          fb.className = 'fallback';
          fb.textContent = s.abbr || s.name.slice(0, 2);
          this.replaceWith(fb);
        };
        el.appendChild(img);
      } else {
        const fb = document.createElement('div');
        fb.className = 'fallback';
        fb.textContent = s.abbr || s.name.slice(0, 2);
        el.appendChild(fb);
      }

      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = s.name;
      el.appendChild(label);

      field.appendChild(el);

      const { w, h } = fieldSize();
      bubbles.push({
        el, size,
        x: Math.random() * Math.max(1, w - size),
        y: Math.random() * Math.max(1, h - size),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2
      });
    });

    if (reduceMotion) {
      // static grid-ish placement, no animation
      bubbles.forEach((b) => {
        b.el.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)';
      });
    } else {
      let bubbleRaf = null;

      function drift() {
        const { w, h } = fieldSize();
        for (const b of bubbles) {
          b.phase += 0.008;
          b.x += b.vx;
          b.y += b.vy + Math.sin(b.phase) * 0.15;

          if (b.x <= 0 || b.x >= w - b.size) { b.vx *= -1; b.x = Math.max(0, Math.min(b.x, w - b.size)); }
          if (b.y <= 0 || b.y >= h - b.size) { b.vy *= -1; b.y = Math.max(0, Math.min(b.y, h - b.size)); }

          b.el.style.transform = 'translate(' + b.x.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px)';
        }
        bubbleRaf = requestAnimationFrame(drift);
      }

      // only animate while visible
      const fieldIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!bubbleRaf) bubbleRaf = requestAnimationFrame(drift);
          } else if (bubbleRaf) {
            cancelAnimationFrame(bubbleRaf);
            bubbleRaf = null;
          }
        });
      }, { threshold: 0 });
      fieldIO.observe(field);

      window.addEventListener('resize', () => {
        const { w, h } = fieldSize();
        for (const b of bubbles) {
          b.x = Math.min(b.x, Math.max(0, w - b.size));
          b.y = Math.min(b.y, Math.max(0, h - b.size));
        }
      });
    }
  }
})();
