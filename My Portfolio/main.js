/* Portfolio behaviour
   1. Config
   2. Role rotator
   3. Scroll reveal
   4. Load more
   5. Init
*/
(() => {
  'use strict';

  /* ---------- 1. Config ---------- */
  const ROLES = ['Graphics Designer', 'UI/UX Designer', 'Framer']; // shown after the role already in the HTML
  const ROLE_INTERVAL = 2600; // ms between role changes
  const REVEAL_SELECTOR = 'section > h2, .contact-title, .item, .project, .tool, .info, form';
  const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 2. Role rotator ---------- */
  // Old role slides up and fades out, the next one rises in from below.
  function initRoleRotator() {
    const el = document.getElementById('role');
    if (!el) return;

    const roles = [el.textContent.trim(), ...ROLES];
    let index = 0;

    setInterval(async () => {
      if (reduceMotion.matches || document.hidden) return;

      const out = el.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-8px)' }],
        { duration: 180, easing: EASE, fill: 'forwards' }
      );
      await out.finished;

      index = (index + 1) % roles.length;
      el.textContent = roles[index];
      el.animate(
        [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
        { duration: 240, easing: EASE }
      );
      out.cancel();
    }, ROLE_INTERVAL);
  }

  /* ---------- 3. Scroll reveal ---------- */
  // Elements fade up the first time they enter the viewport. Items that enter
  // together are staggered 60ms apart (--i, read by css/style.css).
  let observer;

  function watch(el) {
    el.classList.add('reveal');
    observer.observe(el);
  }

  function onIntersect(entries) {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }, order) => {
        observer.unobserve(target);
        target.style.setProperty('--i', Math.min(order, 5));
        target.classList.add('in');

        // Once finished, drop the helper classes so hover transitions are not delayed.
        target.addEventListener('transitionend', (e) => {
          if (e.propertyName === 'opacity') target.classList.remove('reveal', 'in');
        });
      });
  }

  function initScrollReveal() {
    observer = new IntersectionObserver(onIntersect, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (!el.hidden) watch(el);
    });
  }

  /* ---------- 4. Load more ---------- */
  function initLoadMore() {
    const button = document.getElementById('loadMore');
    if (!button) return;

    button.addEventListener('click', () => {
      const cards = [...document.querySelectorAll('.project[hidden]')];
      cards.forEach((card) => {
        card.hidden = false;
        watch(card);
      });
      button.remove();
      cards[0]?.querySelector('a')?.focus({ preventScroll: true }); // keep keyboard users in place
    });
  }

  /* ---------- 5. Init ---------- */
  initRoleRotator();
  initScrollReveal();
  initLoadMore();
})();
