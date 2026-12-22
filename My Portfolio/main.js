/* Portfolio behaviour
   1. Config
   2. Role rotator
   3. Scroll-linked 3D depth reveal
   4. Load more
   5. Init
*/
(() => {
  'use strict';

  /* ---------- 1. Config ---------- */
  const ROLES = ['UI/UX Designer', 'Graphics Designer']; // shown after the role already in the HTML
  const ROLE_INTERVAL = 2600; // ms between role changes
  const REVEAL_SELECTOR = 'section > h2, .contact-title, .item, .project, .tool, .info';
  const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 2. Role rotator ---------- */
  // Old role slides up and fades out, the next one rises in from below.
  // With reduced motion on, the text still rotates but swaps with a plain fade.
  function initRoleRotator() {
    const el = document.getElementById('role');
    if (!el) return;

    const roles = [el.textContent.trim(), ...ROLES];
    let index = 0;

    setInterval(async () => {
      if (document.hidden) return;

      const calm = reduceMotion.matches;
      const out = el.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: calm ? 'none' : 'translateY(-8px)' }],
        { duration: 180, easing: EASE, fill: 'forwards' }
      );
      await out.finished;

      index = (index + 1) % roles.length;
      el.textContent = roles[index];
      el.animate(
        [{ opacity: 0, transform: calm ? 'none' : 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 240, easing: EASE }
      );
      out.cancel();
    }, ROLE_INTERVAL);
  }

  /* ---------- 3. Scroll-linked 3D depth reveal ---------- */
  // The animation is tied to each element's viewport position, not a one-time
  // trigger. It therefore moves forward while scrolling down and reverses
  // naturally while scrolling up.
  const DEPTH_START = 0.92;      // element begins revealing near the viewport bottom
  const DEPTH_END = 0.55;        // element reaches its final position around here
  const DEPTH_DISTANCE = 160;    // starting distance behind the screen, in CSS pixels
  const DEPTH_SCALE = 0.86;      // starting size while the element is far away
  const DEPTH_BLUR = 10;         // starting blur in pixels
  const motionScale = reduceMotion.matches ? 0.35 : 1; // gentler, but still visible, if OS reduced motion is enabled

  let depthElements = [];
  let depthFramePending = false;

  function registerDepthReveal(el) {
    if (!el || el.hidden || el.classList.contains('depth-reveal')) return;
    el.classList.add('depth-reveal');
    depthElements.push(el);
  }

  function updateDepthReveal() {
    depthFramePending = false;

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const start = viewportHeight * DEPTH_START;
    const end = viewportHeight * DEPTH_END;
    const travel = Math.max(1, start - end);

    // Remove cards that have been deleted from the page, such as after UI changes.
    depthElements = depthElements.filter((el) => el.isConnected && !el.hidden);

    depthElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const rawProgress = (start - rect.top) / travel;
      const progress = Math.max(0, Math.min(1, rawProgress));

      // Smoothstep easing: gentle at the start and end, smoother in the middle.
      const eased = progress * progress * (3 - 2 * progress);

      const opacity = 0.06 + (0.94 * eased);
      const blur = DEPTH_BLUR * motionScale * (1 - eased);
      const depth = -DEPTH_DISTANCE * motionScale * (1 - eased);
      const scale = (1 - ((1 - DEPTH_SCALE) * motionScale)) + (((1 - DEPTH_SCALE) * motionScale) * eased);

      el.style.setProperty('--depth-opacity', opacity.toFixed(3));
      el.style.setProperty('--depth-blur', `${blur.toFixed(2)}px`);
      el.style.setProperty('--depth-z', `${depth.toFixed(2)}px`);
      el.style.setProperty('--depth-scale', scale.toFixed(4));
    });
  }

  function requestDepthUpdate() {
    if (depthFramePending) return;
    depthFramePending = true;
    requestAnimationFrame(updateDepthReveal);
  }

  function initScrollReveal() {
    document.querySelectorAll(REVEAL_SELECTOR).forEach(registerDepthReveal);

    window.addEventListener('scroll', requestDepthUpdate, { passive: true });
    window.addEventListener('resize', requestDepthUpdate);
    updateDepthReveal();
  }

  /* ---------- 4. Load more ---------- */
  function initLoadMore() {
    const button = document.getElementById('loadMore');
    if (!button) return;

    button.addEventListener('click', () => {
      const cards = [...document.querySelectorAll('.project[hidden]')];
      cards.forEach((card) => {
        card.hidden = false;
        registerDepthReveal(card);
      });
      button.remove();
      requestDepthUpdate();
      cards[0]?.querySelector('a')?.focus({ preventScroll: true }); // keep keyboard users in place
    });
  }
  
    /* ---------- Image fade-in ---------- */
  function initImageFade() {
    document.querySelectorAll('.thumb img').forEach((img) => {
      if (img.complete) return; // cached images show straight away
      img.classList.add('loading');
      const done = () => img.classList.remove('loading');
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

    /* ---------- Contact form feedback ---------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const button = form.querySelector('button[type="submit"]');
    const original = button.textContent;
    let timer;

    function swapLabel(text) {
      const calm = reduceMotion.matches;
      button.textContent = text;
      button.animate(
        [{ opacity: 0, transform: calm ? 'none' : 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: EASE }
      );
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearTimeout(timer);
      form.reset();
      swapLabel('Message sent');
      timer = setTimeout(() => swapLabel(original), 2400);
    });
  }

  /* ---------- 5. Init ---------- */
  initRoleRotator();
  initScrollReveal();
  initLoadMore();
  initImageFade();
  initContactForm();
})();