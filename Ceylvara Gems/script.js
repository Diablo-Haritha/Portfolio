(function () {
  'use strict';

  /* ---------------------------------------------------------
     CONFIG
     --------------------------------------------------------- */
  var WA_NUMBER = '94766609974';
  var DEFAULT_MSG = 'Hello! I would like to inquire about Sri Lankan gemstones.';
  var EMAIL = 'info@example.com';   // TODO: replace with your real inquiry email
  var SITE_PHONE = '+' + WA_NUMBER;

  /* ---------------------------------------------------------
     IMAGE DATA
     Change a file name here and every place that uses it updates.
     --------------------------------------------------------- */
  var IMAGE_DIR = 'images/';

  var IMAGES = {
    hero:                'hero-sapphire-ring.jpg',
    heroFallback:        'Ceylon Royal Blue Sapphire.webp',   // used if the hero photo is missing
    heritageMiner:       'heritage-miner.jpg',

    ceylonBlueSapphire:  'Ceylon Royal Blue Sapphire.webp',
    padparadscha:        'Padparadscha Sapphire.webp',
    alexandrite:         'Ceylon Alexandrite.jpg',
    starSapphire:        'Ceylon Star Sapphire.webp',
    greenSapphire:       'Green Sapphire.png',
    yellowSapphire:      'Yellow Sapphire.png',
    spinel:              'Natural Ceylon Spinel.jpg',
    moonstone:           'Meetiyagoda Blue Moonstone.jpg',
    naturalRedGarnet:    'Natural Red.jpg',
    naturalBlueSapphire: 'Natural Blue Sapphire.jpg',
    rhodoliteGarnet:     'Rhodolite Garnet.jpg',
    redGarnet:           'Red Garnet.jpg'
  };

  function imgUrl(key) {
    var file = IMAGES[key];
    return file ? IMAGE_DIR + encodeURIComponent(file) : '';
  }

  function waUrl(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function mailUrl(subject, body) {
    return 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) +
           '&body=' + encodeURIComponent(body);
  }

  var header       = document.querySelector('.site-header');
  var navLinks     = document.getElementById('navLinks');
  var hamburger    = document.getElementById('hamburger');
  var hamburgerIco = hamburger.querySelector('i');
  var progressBar  = document.getElementById('scrollProgress');

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. Header height sync
     --------------------------------------------------------- */
  function syncHeaderHeight() {
    document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  if ('ResizeObserver' in window) {
    new ResizeObserver(syncHeaderHeight).observe(header);
  }

  /* ---------------------------------------------------------
     2. Header compact state + scroll progress bar
     --------------------------------------------------------- */
  var ticking = false;
  var maxScroll = 0;

  function measureDoc() {
    maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  }
  measureDoc();
  window.addEventListener('load', measureDoc);
  window.addEventListener('resize', measureDoc);
  if ('ResizeObserver' in window) { new ResizeObserver(measureDoc).observe(document.body); }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;

    header.classList.toggle('scrolled', y > 30);

    if (progressBar) {
      var ratio = maxScroll > 0 ? Math.min(y / maxScroll, 1) : 0;
      progressBar.style.transform = 'scaleX(' + ratio + ')';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     3. WhatsApp links
     --------------------------------------------------------- */
  document.querySelectorAll('[data-wa="default"]').forEach(function (el) {
    el.href = waUrl(DEFAULT_MSG);
  });
  document.querySelectorAll('[data-gem]').forEach(function (el) {
    el.href = waUrl(
      'Hello! I came across your website and I would like to receive more details, ' +
      'pictures, or videos of the ' + el.dataset.gem + '.'
    );
  });

  /* ---------------------------------------------------------
     3a. Email links
     --------------------------------------------------------- */
  document.querySelectorAll('[data-email="default"]').forEach(function (el) {
    el.href = mailUrl('Inquiry about Sri Lankan gemstones', DEFAULT_MSG);
    if (el.hasAttribute('data-email-text')) el.textContent = EMAIL;
  });
  document.querySelectorAll('[data-email-gem]').forEach(function (el) {
    var gem = el.dataset.emailGem;
    el.href = mailUrl(
      'Inquiry: ' + gem,
      'Hello,\n\nI came across your website and I would like to receive more details, ' +
      'pictures, or videos of the ' + gem + '.\n\nThank you.'
    );
  });

  /* ---------------------------------------------------------
     3b. Images (set from the IMAGES data above)
     --------------------------------------------------------- */
  /* Quiet placeholder so a missing photo reads as "photo pending", not a broken icon. */
  var PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#f5efe1"/>' +
    '<path d="M160 120l20-28h40l20 28-40 62z M160 120h80 M180 92l20 28 20-28 M200 120v62" ' +
    'fill="none" stroke="#c4a468" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>');

  document.querySelectorAll('img[data-img]').forEach(function (img) {
    var key = img.dataset.img;
    img.onerror = function () {
      img.onerror = null;
      if (key === 'hero') {
        img.onerror = function () { img.onerror = null; img.src = PLACEHOLDER; };
        img.src = imgUrl('heroFallback');
      } else {
        img.src = PLACEHOLDER;
      }
    };
    img.src = imgUrl(key);
  });

  /* Links that open a new tab say so to screen readers. */
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    var hint = document.createElement('span');
    hint.className = 'sr-only';
    hint.textContent = ' (opens in a new tab)';
    a.appendChild(hint);
  });

  var originPhoto = document.querySelector('.origin-photo');
  if (originPhoto) {
    originPhoto.style.setProperty('--origin-img', 'url("' + imgUrl('heritageMiner') + '")');
  }

  /* Structured-data phone number (kept out of the HTML) */
  var ld = document.querySelector('script[type="application/ld+json"]');
  if (ld) {
    try {
      var data = JSON.parse(ld.textContent);
      data.telephone = SITE_PHONE;
      ld.textContent = JSON.stringify(data, null, 2);
    } catch (e) { /* leave structured data untouched */ }
  }

  /* ---------------------------------------------------------
     4. Mobile navigation
     --------------------------------------------------------- */
  function closeMenu() {
    if (!navLinks.classList.contains('active')) return;
    navLinks.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    hamburgerIco.classList.add('fa-bars');
    hamburgerIco.classList.remove('fa-xmark');
    document.documentElement.classList.remove('no-scroll');
  }

  hamburger.addEventListener('click', function () {
    var isOpen = !navLinks.classList.contains('active');
    navLinks.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    hamburgerIco.classList.toggle('fa-bars', !isOpen);
    hamburgerIco.classList.toggle('fa-xmark', isOpen);
    document.documentElement.classList.toggle('no-scroll', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  var desktopQuery = window.matchMedia('(min-width: 769px)');
  var onBreakpointChange = function (e) { if (e.matches) closeMenu(); };
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', onBreakpointChange);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(onBreakpointChange);
  }

  /* ---------------------------------------------------------
     5. Scroll spy
     --------------------------------------------------------- */
  var spyLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );
  var spySections = spyLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        spyLinks.forEach(function (a) {
          var isCurrent = a.getAttribute('href') === id;
          a.classList.toggle('active', isCurrent);
          if (isCurrent) {
            a.setAttribute('aria-current', 'true');
          } else {
            a.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    spySections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------------------------------------------------------
     6. FAQ accordion
     --------------------------------------------------------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var button = item.querySelector('.faq-question');
    button.addEventListener('click', function () {
      var wasOpen = item.classList.contains('active');
      faqItems.forEach(function (other) {
        other.classList.remove('active');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     8. Animated counters
     --------------------------------------------------------- */
  function animateCount(el, target, suffix, duration) {
    duration = duration || 1700;
    var start = performance.now();

    function tick(now) {
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = Math.round(target * eased);
      el.textContent = value.toLocaleString() + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent = (+el.dataset.target).toLocaleString() + (el.dataset.suffix || '');
      });
    } else {
      var counterObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          animateCount(el, +el.dataset.target, el.dataset.suffix || '');
          obs.unobserve(el);
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { counterObserver.observe(el); });
    }
  }

  /* ---------------------------------------------------------
     10. Lightbox
     --------------------------------------------------------- */
  var lightbox        = document.getElementById('lightbox');
  var lightboxMedia   = document.getElementById('lightboxMedia');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lastFocused     = null;

  function setBackgroundInert(on) {
    document.querySelectorAll('.skip-link, .site-header, main, footer, .floating-whatsapp').forEach(function (el) {
      if (on) { el.setAttribute('inert', ''); } else { el.removeAttribute('inert'); }
    });
  }

  function openLightbox(mediaEl, title) {
    lightboxMedia.innerHTML = '';
    lightboxCaption.textContent = title || '';

    var cloned;
    if (mediaEl.tagName === 'IMG') {
      cloned = document.createElement('img');
      cloned.src = mediaEl.currentSrc || mediaEl.src;
      cloned.alt = mediaEl.alt || title || '';
    } else {
      cloned = mediaEl.cloneNode(true);
      cloned.style.cursor = 'default';
    }
    lightboxMedia.appendChild(cloned);

    lastFocused = document.activeElement;
    setBackgroundInert(true);
    lightbox.hidden = false;
    document.documentElement.classList.add('no-scroll');
    lightbox.querySelector('.lightbox-close').focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    setBackgroundInert(false);
    lightboxMedia.innerHTML = '';
    document.documentElement.classList.remove('no-scroll');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.querySelectorAll('.gem-card, .profile-card').forEach(function (card) {
    var media = card.querySelector('.img-placeholder, img');
    var titleEl = card.querySelector('.profile-title, h3');
    var title = titleEl ? titleEl.textContent.trim() : '';

    if (!media) return;

    media.setAttribute('role', 'button');
    media.setAttribute('tabindex', '0');
    media.setAttribute('aria-label', 'View ' + (title || 'gem') + ' enlarged');

    function open() { openLightbox(media, title); }

    media.addEventListener('click', open);
    media.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        open();
      }
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') { closeLightbox(); return; }
    // The close button is the only control inside the dialog, so keep focus on it.
    if (e.key === 'Tab') {
      e.preventDefault();
      lightbox.querySelector('.lightbox-close').focus();
    }
  });

  /* ---------------------------------------------------------
     11. Current year
     --------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();