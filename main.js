/* Portfolio behaviour
   1. Config
   2. Load more
   3. Intro reveal
   4. Role swap
*/
(() => {
  'use strict';

  /* ---------- 1. Config ---------- */
  const ROLES = ['UI/UX Designer', 'Graphics Designer']; // shown after the role already in the HTML
  const ROLE_INTERVAL = 2600; // ms between role changes
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
/* 
   2. Load more
*/

  function initLoadMore() {
    const button = document.getElementById('loadMore');
    if (!button) return;

    button.addEventListener('click', () => {
      const cards = [...document.querySelectorAll('.project[hidden]')];
      cards.forEach((card) => {
        card.classList.add('is-new');
        card.hidden = false;
      });
      button.remove();
      cards[0]?.querySelector('a')?.focus({ preventScroll: true });
    });
  }

  /* ---------- 3. Intro reveal ---------- */
  function initReveal() {
    const main = document.querySelector('main');
    if (!main || reduceMotion.matches) return;

    main.classList.add('t-stagger');
    main.querySelectorAll(':scope > .hello, :scope > h1, :scope > .lead, :scope > .stats')
      .forEach((line, index) => {
        line.style.setProperty('--line', index);
        line.classList.add('t-stagger-line');
      });
    void main.offsetHeight; // paint the hidden state first
    main.classList.add('is-shown');
  }

  /* ---------- 4. Role swap ---------- */
  function initRoles() {
    const role = document.getElementById('role');
    if (!role || reduceMotion.matches) return;

    const text = document.createElement('span');
    text.className = 't-text-swap';
    text.textContent = role.textContent.trim();
    role.replaceChildren(text);

    const roles = [text.textContent, ...ROLES];
    const duration = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')
    ) || 150;
    let index = 0;

    setInterval(() => {
      index = (index + 1) % roles.length;
      text.classList.add('is-exit');
      setTimeout(() => {
        text.textContent = roles[index];
        text.classList.remove('is-exit');
        text.classList.add('is-enter-start');
        void text.offsetHeight;
        text.classList.remove('is-enter-start');
      }, duration);
    }, ROLE_INTERVAL);
  }

  initLoadMore();
  initReveal();
  initRoles();
})();