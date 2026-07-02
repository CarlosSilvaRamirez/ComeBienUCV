// ============================================
// Come Bien UCV — Motion Engine
// Scroll reveal, animated counters, nutrient bars,
// 3D tilt (desktop), and ripple. Respects reduced-motion.
// ============================================

const Motion = {
  _revealObserver: null,
  _barObserver: null,
  _tiltBound: [],

  reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  isDesktop() {
    return window.matchMedia('(min-width: 992px)').matches;
  },

  /** Run all in-view animations for a freshly rendered page. */
  init(root = document) {
    this.cleanup();
    this.initReveal(root);
    this.initCounters(root);
    this.initNutrientBars(root);
    this.initTilt(root);
  },

  cleanup() {
    if (this._revealObserver) { this._revealObserver.disconnect(); this._revealObserver = null; }
    if (this._barObserver) { this._barObserver.disconnect(); this._barObserver = null; }
    this._tiltBound.forEach(({ el, move, leave }) => {
      el.removeEventListener('mousemove', move);
      el.removeEventListener('mouseleave', leave);
    });
    this._tiltBound = [];
  },

  // ── Scroll reveal ──
  initReveal(root = document) {
    const els = root.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (this.reduced() || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    this._revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          this._revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => this._revealObserver.observe(el));

    // Reveal above-the-fold immediately (don't wait for the async IO callback,
    // which also guards against environments where IO frames never fire).
    requestAnimationFrame(() => {
      const vh = window.innerHeight || 800;
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < vh + 40) el.classList.add('visible');
      });
    });
  },

  // ── Animated counters: [data-count], data-count-prefix/suffix/decimals ──
  initCounters(root = document) {
    const els = root.querySelectorAll('[data-count]');
    els.forEach(el => {
      const target = parseFloat(el.dataset.count);
      if (isNaN(target)) return;
      const prefix = el.dataset.countPrefix || '';
      const suffix = el.dataset.countSuffix || '';
      const decimals = parseInt(el.dataset.countDecimals || '0', 10);
      const fmt = (v) => prefix + v.toFixed(decimals) + suffix;

      if (this.reduced()) { el.textContent = fmt(target); return; }
      this.countUp(el, target, fmt);
    });
  },

  countUp(el, target, fmt, duration = 1100) {
    const start = performance.now();
    const from = 0;
    const step = (now) => {
      const p = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = fmt(from + (target - from) * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(step);
  },

  // ── Nutrient bars & macro segments fill when visible ──
  initNutrientBars(root = document) {
    const bars = root.querySelectorAll('[data-width]');
    if (!bars.length) return;
    if (this.reduced() || !('IntersectionObserver' in window)) {
      bars.forEach(b => { b.style.width = `${b.dataset.width}%`; });
      return;
    }
    bars.forEach(b => { b.style.width = '0%'; });
    this._barObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const b = e.target;
          requestAnimationFrame(() => { b.style.width = `${b.dataset.width}%`; });
          this._barObserver.unobserve(b);
        }
      });
    }, { threshold: 0.4 });
    bars.forEach(b => this._barObserver.observe(b));
  },

  // ── 3D tilt on .tilt cards (desktop only) ──
  initTilt(root = document) {
    if (this.reduced() || !this.isDesktop()) return;
    root.querySelectorAll('.tilt').forEach(el => {
      const move = (ev) => {
        const r = el.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width - 0.5;
        const py = (ev.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-4px)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      this._tiltBound.push({ el, move, leave });
    });
  },

  // ── Ripple ink (global delegated) ──
  ripple(ev) {
    if (this.reduced()) return;
    const target = ev.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ink = document.createElement('span');
    ink.className = 'ripple-ink';
    const light = target.matches('.btn-primary, .btn-accent, .nav-item.active') === false;
    if (light && !target.classList.contains('btn-primary')) ink.classList.add('dark');
    ink.style.width = ink.style.height = `${size}px`;
    ink.style.left = `${ev.clientX - rect.left - size / 2}px`;
    ink.style.top = `${ev.clientY - rect.top - size / 2}px`;
    const prevPos = getComputedStyle(target).position;
    if (prevPos === 'static') target.style.position = 'relative';
    target.appendChild(ink);
    ink.addEventListener('animationend', () => ink.remove());
  },

  /** Global one-time ripple delegation for interactive cards. */
  bindRipple() {
    document.addEventListener('click', (ev) => {
      const el = ev.target.closest('.ripple-on');
      if (el) {
        // create ink relative to el
        const rect = el.getBoundingClientRect();
        if (this.reduced()) return;
        const size = Math.max(rect.width, rect.height);
        const ink = document.createElement('span');
        ink.className = 'ripple-ink dark';
        ink.style.width = ink.style.height = `${size}px`;
        ink.style.left = `${ev.clientX - rect.left - size / 2}px`;
        ink.style.top = `${ev.clientY - rect.top - size / 2}px`;
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        if (getComputedStyle(el).overflow !== 'hidden') el.style.overflow = 'hidden';
        el.appendChild(ink);
        ink.addEventListener('animationend', () => ink.remove());
      }
    });
  }
};
