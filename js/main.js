/**
 * Association of ABU Geoscientists (AAG) — Main Interactive Script
 * Pure vanilla JS (no build step, works on file:// and static hosts).
 */

(function () {
  'use strict';

  const DATA = window.AAG_DATA || {};

  // Escape HTML and highlight [PLACEHOLDER] markers cleanly
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCopy(str) {
    const safe = esc(str);
    return safe.replace(/\[PLACEHOLDER([^\]]*)\]/g, function (_, extra) {
      return '<span class="placeholder-tag" title="Placeholder copy to verify">PLACEHOLDER' + extra + '</span>';
    });
  }

  // Find gallery metadata (caption/alt/eventLabel) for any image path
  function findMediaMeta(src) {
    const list = DATA.gallery || [];
    const found = list.find(function (item) { return item.src === src; });
    if (found) return found;
    return {
      src: src,
      eventLabel: 'AAG Event Archive',
      caption: 'Association of ABU Geoscientists event photograph.',
      alt: 'Association of ABU Geoscientists event photograph'
    };
  }

  /* ========================================================================
     1. Navigation: Transparent-to-Solid Scroll & Mobile Hamburger Drawer
     ======================================================================== */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('nav-drawer');

    if (header && header.classList.contains('site-header--transparent')) {
      const updateHeaderScroll = function () {
        if (window.scrollY > 40) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      updateHeaderScroll();
      window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    }

    if (toggle && drawer) {
      const setOpen = function (open) {
        drawer.classList.toggle('is-open', open);
        if (header) header.classList.toggle('is-menu-open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        document.body.style.overflow = open ? 'hidden' : '';
      };

      toggle.addEventListener('click', function () {
        const isOpen = drawer.classList.contains('is-open');
        setOpen(!isOpen);
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setOpen(false); });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setOpen(false);
          toggle.focus();
        }
      });
    }
  }

  /* ========================================================================
     2. Scroll Reveal (IntersectionObserver, respects prefers-reduced-motion)
     ======================================================================== */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

    els.forEach(function (el) { observer.observe(el); });
  }

  /* ========================================================================
     3. Lightbox Modal (Click, Arrows, Keyboard Esc/Left/Right, Touch Swipe)
     ======================================================================== */
  const Lightbox = (function () {
    let items = [];
    let currentIndex = 0;
    let lastFocus = null;
    let touchStartX = 0;

    const modal = document.getElementById('lightbox');
    if (!modal) {
      return { open: function () {} };
    }

    const imgEl = modal.querySelector('.lightbox__img');
    const eventEl = modal.querySelector('.lightbox__event');
    const captionEl = modal.querySelector('.lightbox__caption');
    const counterEl = modal.querySelector('.lightbox__counter');
    const closeBtn = modal.querySelector('.lightbox__close');
    const prevBtn = modal.querySelector('.lightbox__prev');
    const nextBtn = modal.querySelector('.lightbox__next');

    function render() {
      const item = items[currentIndex];
      if (!item) return;
      imgEl.src = item.src;
      imgEl.alt = item.alt || item.caption || 'Event photo';
      eventEl.textContent = item.eventLabel || '';
      captionEl.textContent = item.caption || '';
      counterEl.textContent = (currentIndex + 1) + ' / ' + items.length;

      const multi = items.length > 1;
      prevBtn.style.display = multi ? 'inline-flex' : 'none';
      nextBtn.style.display = multi ? 'inline-flex' : 'none';
    }

    function open(list, index) {
      if (!list || !list.length) return;
      items = list;
      currentIndex = Math.max(0, Math.min(index || 0, list.length - 1));
      lastFocus = document.activeElement;
      render();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    function step(delta) {
      if (items.length <= 1) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      render();
    }

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    modal.addEventListener('touchstart', function (e) {
      if (e.changedTouches && e.changedTouches.length) {
        touchStartX = e.changedTouches[0].screenX;
      }
    }, { passive: true });

    modal.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        step(diff > 0 ? -1 : 1);
      }
    }, { passive: true });

    return { open: open };
  })();

  /* ========================================================================
     4. Shared Component Renderers
     ======================================================================== */
  function getMonogram(name) {
    if (/NGSA/i.test(name)) return 'NGSA';
    if (/Additional/i.test(name)) return 'AAG+';
    const words = String(name || '')
      .replace(/\(.*?\)/g, '')
      .split(/\s+/)
      .filter(function (w) { return w && !/^(and|of|the|limited|ltd|company|group|nigeria)$/i.test(w); });
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return (words[0] || 'AG').slice(0, 2).toUpperCase();
  }

  function renderPartners(containerId) {
    const el = document.getElementById(containerId);
    if (!el || !DATA.partners) return;
    el.innerHTML = DATA.partners.map(function (p) {
      const mediaHtml = p.logo
        ? '<img class="partner-badge__logo" src="' + esc(p.logo) + '" alt="' + esc(p.logoAlt || (p.name + ' logo')) + '" loading="lazy">'
        : '<span class="partner-monogram" aria-hidden="true">' + esc(getMonogram(p.name)) + '</span>';
      return (
        '<div class="partner-badge reveal">' +
          '<div class="partner-badge__media">' + mediaHtml + '</div>' +
          '<div class="partner-badge__body">' +
            '<span class="partner-badge__name">' + esc(p.name) + '</span>' +
            '<span class="partner-badge__kind">' + esc(p.kind) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderFooter() {
    const copyEl = document.getElementById('footer-copy');
    if (copyEl && DATA.association) {
      copyEl.textContent = DATA.association.copyright;
    }
    const socialWrap = document.getElementById('footer-socials');
    if (socialWrap && DATA.contact) {
      const links = socialWrap.querySelectorAll('a[data-social]');
      links.forEach(function (a) {
        const key = a.getAttribute('data-social');
        if (DATA.contact[key]) a.href = DATA.contact[key];
      });
    }
  }

  /* ========================================================================
     5. Page-Specific Hydrators
     ======================================================================== */
  function renderHomePage() {
    const assoc = DATA.association;
    const heroImg = document.getElementById('hero-img');
    if (heroImg && assoc) {
      heroImg.src = assoc.heroImage;
      heroImg.alt = assoc.heroAlt;
    }

    const aboutEl = document.getElementById('home-about-snippet');
    if (aboutEl && DATA.about) {
      aboutEl.innerHTML = formatCopy(DATA.about.homeSnippet);
    }

    const highlightsEl = document.getElementById('home-highlights');
    if (highlightsEl && DATA.highlights) {
      highlightsEl.innerHTML = DATA.highlights.map(function (h) {
        return (
          '<article class="highlight-card reveal">' +
            '<div class="highlight-card__num">' + esc(h.number) + '</div>' +
            '<h3 class="highlight-card__label">' + esc(h.label) + '</h3>' +
            '<p class="highlight-card__desc">' + formatCopy(h.description) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    const latestEl = document.getElementById('home-latest-event');
    if (latestEl && DATA.projects && DATA.projects.length) {
      const latest = DATA.projects[0];
      const coverMeta = findMediaMeta(latest.cover);
      latestEl.innerHTML =
        '<div class="split__media reveal">' +
          '<img src="' + esc(latest.cover) + '" alt="' + esc(coverMeta.alt) + '" loading="lazy">' +
          '<div class="split__caption">' + esc(latest.date) + ' &bull; ' + esc(latest.venue) + '</div>' +
        '</div>' +
        '<div class="reveal">' +
          '<span class="eyebrow">Latest Milestone</span>' +
          '<h2 class="section-title">' + esc(latest.title) + '</h2>' +
          '<p>' + formatCopy(latest.summary) + '</p>' +
          '<ul class="timeline-item__highlights">' +
            latest.highlights.slice(0, 4).map(function (item) {
              return '<li>' + formatCopy(item) + '</li>';
            }).join('') +
          '</ul>' +
          '<div class="hero__actions">' +
            '<a class="btn btn--forest" href="projects.html#' + esc(latest.id) + '">Explore All 4 Projects</a>' +
            '<a class="btn btn--outline-dark" href="gallery.html">View Photo Gallery</a>' +
          '</div>' +
        '</div>';
    }

    renderPartners('home-partners');
  }

  function renderAboutPage() {
    if (!DATA.about) return;
    const missionEl = document.getElementById('about-mission');
    const visionEl = document.getElementById('about-vision');
    if (missionEl) missionEl.innerHTML = formatCopy(DATA.about.mission);
    if (visionEl) visionEl.innerHTML = formatCopy(DATA.about.vision);

    const whatWeDoEl = document.getElementById('about-what-we-do');
    if (whatWeDoEl && DATA.about.whatWeDo) {
      whatWeDoEl.innerHTML = DATA.about.whatWeDo.map(function (item, idx) {
        return (
          '<article class="info-card reveal ' + (idx === 1 ? 'info-card--accent' : '') + '">' +
            '<div class="info-card__icon" aria-hidden="true">' +
              '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                (idx === 0
                  ? '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>'
                  : idx === 1
                  ? '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
                  : '<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>') +
              '</svg>' +
            '</div>' +
            '<h3>' + esc(item.title) + '</h3>' +
            '<p>' + formatCopy(item.description) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    const storyEl = document.getElementById('about-story');
    if (storyEl && DATA.about.originStory) {
      storyEl.innerHTML = DATA.about.originStory.map(function (p) {
        return '<p>' + formatCopy(p) + '</p>';
      }).join('');
    }

    renderPartners('about-partners');
  }

  function renderProjectsPage() {
    const container = document.getElementById('projects-timeline');
    if (!container || !DATA.projects) return;

    container.innerHTML = DATA.projects.map(function (proj) {
      const thumbs = (proj.photos || []).map(function (src, idx) {
        const meta = findMediaMeta(src);
        return (
          '<button type="button" class="timeline-thumb" data-project-id="' + esc(proj.id) + '" data-photo-idx="' + idx + '" aria-label="Enlarge photo: ' + esc(meta.caption) + '">' +
            '<img src="' + esc(src) + '" alt="' + esc(meta.alt) + '" loading="lazy">' +
          '</button>'
        );
      }).join('');

      return (
        '<article class="timeline-item reveal" id="' + esc(proj.id) + '">' +
          '<span class="timeline-item__marker" aria-hidden="true"></span>' +
          '<div class="timeline-item__meta">' +
            '<span class="date-pill">' + formatCopy(proj.date) + '</span>' +
            '<span class="venue-text">' + formatCopy(proj.venue) + '</span>' +
          '</div>' +
          '<h2 class="timeline-item__title">' + esc(proj.title) + '</h2>' +
          '<p>' + formatCopy(proj.summary) + '</p>' +
          '<ul class="timeline-item__highlights">' +
            (proj.highlights || []).map(function (h) {
              return '<li>' + formatCopy(h) + '</li>';
            }).join('') +
          '</ul>' +
          '<div class="timeline-gallery">' + thumbs + '</div>' +
        '</article>'
      );
    }).join('');

    container.addEventListener('click', function (e) {
      const btn = e.target.closest('.timeline-thumb');
      if (!btn) return;
      const pid = btn.getAttribute('data-project-id');
      const idx = parseInt(btn.getAttribute('data-photo-idx'), 10) || 0;
      const proj = DATA.projects.find(function (p) { return p.id === pid; });
      if (!proj) return;
      const list = (proj.photos || []).map(findMediaMeta);
      Lightbox.open(list, idx);
    });
  }

  function renderGalleryPage() {
    const filterWrap = document.getElementById('gallery-filters');
    const gridWrap = document.getElementById('gallery-grid');
    if (!filterWrap || !gridWrap || !DATA.gallery) return;

    let activeCategory = 'all';

    function getFiltered() {
      if (activeCategory === 'all') return DATA.gallery;
      return DATA.gallery.filter(function (item) { return item.category === activeCategory; });
    }

    function drawFilters() {
      filterWrap.innerHTML = (DATA.galleryFilters || []).map(function (f) {
        const active = f.id === activeCategory;
        return (
          '<button type="button" class="filter-btn ' + (active ? 'is-active' : '') + '" data-filter="' + esc(f.id) + '" aria-pressed="' + active + '">' +
            esc(f.label) +
          '</button>'
        );
      }).join('');
    }

    function drawGrid() {
      const items = getFiltered();
      gridWrap.innerHTML = items.map(function (item, idx) {
        return (
          '<figure class="gallery-card">' +
            '<button type="button" class="gallery-card__btn" data-gallery-idx="' + idx + '" aria-label="View enlarged photo: ' + esc(item.caption) + '">' +
              '<img class="gallery-card__img" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy">' +
              '<figcaption class="gallery-card__caption">' +
                '<span class="gallery-card__event">' + esc(item.eventLabel) + '</span>' +
                esc(item.caption) +
              '</figcaption>' +
            '</button>' +
          '</figure>'
        );
      }).join('');
    }

    filterWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-filter') || 'all';
      drawFilters();
      drawGrid();
    });

    gridWrap.addEventListener('click', function (e) {
      const btn = e.target.closest('.gallery-card__btn');
      if (!btn) return;
      const idx = parseInt(btn.getAttribute('data-gallery-idx'), 10) || 0;
      Lightbox.open(getFiltered(), idx);
    });

    drawFilters();
    drawGrid();
  }

  function buildPersonCard(person) {
    const hasPhoto = Boolean(person.photo && person.photo.trim());
    const mediaHtml = hasPhoto
      ? '<img src="' + esc(person.photo) + '" alt="Portrait of ' + esc(person.name) + ', ' + esc(person.role) + '" loading="lazy">'
      : '<div class="person-placeholder" role="img" aria-label="Portrait placeholder for ' + esc(person.name) + '">' +
          '<svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-hidden="true">' +
            '<circle cx="44" cy="44" r="40" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="4 4"/>' +
            '<circle cx="44" cy="33" r="14" fill="currentColor" fill-opacity="0.22"/>' +
            '<path d="M19 72c3.5-13 13.5-20 25-20s21.5 7 25 20" fill="currentColor" fill-opacity="0.22"/>' +
          '</svg>' +
        '</div>';

    const nameHtml = person.isPlaceholder
      ? esc(person.name) + ' <span class="placeholder-tag">PLACEHOLDER</span>'
      : esc(person.name);

    const roleHtml = person.isPlaceholder
      ? esc(person.role) + ' (Placeholder)'
      : esc(person.role);

    return (
      '<article class="person-card ' + (person.featured ? 'person-card--featured ' : '') + 'reveal">' +
        '<div class="person-card__media">' + mediaHtml + '</div>' +
        '<div class="person-card__body">' +
          '<span class="person-card__role">' + roleHtml + '</span>' +
          '<h3 class="person-card__name">' + nameHtml + '</h3>' +
          '<p class="person-card__bio">' + formatCopy(person.bio) + '</p>' +
        '</div>' +
      '</article>'
    );
  }

  function renderLeadershipPage() {
    const boardIntroEl = document.getElementById('board-intro');
    const boardGridEl = document.getElementById('board-grid');
    const excosIntroEl = document.getElementById('excos-intro');
    const excosGridEl = document.getElementById('excos-grid');

    if (boardIntroEl && DATA.boardIntro) boardIntroEl.textContent = DATA.boardIntro;
    if (excosIntroEl && DATA.executivesIntro) excosIntroEl.textContent = DATA.executivesIntro;

    if (boardGridEl && DATA.boardOfTrustees) {
      boardGridEl.innerHTML = DATA.boardOfTrustees.map(buildPersonCard).join('');
    }
    if (excosGridEl && DATA.executives) {
      excosGridEl.innerHTML = DATA.executives.map(buildPersonCard).join('');
    }

    // Accessible Tabs (Board of Trustees vs Executive Committee)
    const tabBtns = document.querySelectorAll('.tab-btn[role="tab"]');
    const panels = document.querySelectorAll('.tab-panel[role="tabpanel"]');

    function activateTab(targetId) {
      tabBtns.forEach(function (btn) {
        const selected = btn.getAttribute('aria-controls') === targetId;
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== targetId;
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('aria-controls');
        activateTab(targetId);
        if (history.replaceState) {
          history.replaceState(null, '', '#' + targetId);
        }
      });
    });

    if (window.location.hash === '#excos' || window.location.hash === '#board') {
      activateTab(window.location.hash.slice(1));
    }
  }

  function renderContactPage() {
    const c = DATA.contact || {};
    const emailEl = document.getElementById('contact-email');
    const phoneEl = document.getElementById('contact-phone');
    const locEl = document.getElementById('contact-location');
    const liEl = document.getElementById('contact-linkedin');

    if (emailEl && c.email) {
      emailEl.innerHTML = '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' +
        (c.emailIsPlaceholder ? ' <span class="placeholder-tag">PLACEHOLDER</span>' : '');
    }
    if (phoneEl && c.phone) {
      phoneEl.innerHTML = '<a href="tel:' + esc(c.phone.replace(/\s+/g, '')) + '">' + esc(c.phone) + '</a>' +
        (c.phoneIsPlaceholder ? ' <span class="placeholder-tag">PLACEHOLDER</span>' : '');
    }
    if (locEl && c.location) locEl.textContent = c.location;
    if (liEl && c.linkedin) {
      liEl.innerHTML = '<a href="' + esc(c.linkedin) + '" target="_blank" rel="noopener noreferrer">Association of ABU Geoscientists</a> <span class="placeholder-tag">PLACEHOLDER</span>';
    }

    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (form && status) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = form.querySelector('#fullName').value.trim();
        const email = form.querySelector('#email').value.trim();
        const interest = form.querySelector('#interest').value;
        const gradYear = form.querySelector('#gradYear').value.trim();
        const message = form.querySelector('#message').value.trim();

        if (!name || !email || !message) {
          status.className = 'form-status is-visible form-status--error';
          status.textContent = 'Please fill in your name, email address, and message before submitting.';
          return;
        }

        const recipient = c.email || 'hello@abugeoscientists.org';
        const subject = encodeURIComponent('[AAG Website] ' + interest + ' — ' + name);
        const body = encodeURIComponent(
          'Name: ' + name + '\n' +
          'Email: ' + email + '\n' +
          'Interest: ' + interest + '\n' +
          'ABU Graduation Year / Affiliation: ' + (gradYear || 'N/A') + '\n\n' +
          'Message:\n' + message
        );

        status.className = 'form-status is-visible form-status--success';
        status.innerHTML =
          'Your default email client should open shortly with a pre-filled message to <strong>' + esc(recipient) + '</strong>. ' +
          'If it does not open automatically, <a href="mailto:' + esc(recipient) + '?subject=' + subject + '&body=' + body + '" style="text-decoration:underline;font-weight:700;">click here to send via email</a>.';

        window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
      });
    }
  }

  function renderImpactPage() {
    const imp = DATA.impact;
    if (!imp) return;

    const heroCard = document.getElementById('impact-hero-card');
    if (heroCard) {
      heroCard.innerHTML =
        '<div class="impact-hero-card__count">' + formatCopy(imp.studentsPlacedCount) + '</div>' +
        '<div>' +
          '<h2 class="impact-hero-card__label">' + esc(imp.studentsPlacedLabel) + '</h2>' +
          '<p class="impact-hero-card__note">' + formatCopy(imp.studentsPlacedNote) + '</p>' +
        '</div>';
    }

    const statsEl = document.getElementById('impact-stats');
    if (statsEl && imp.stats) {
      statsEl.innerHTML = imp.stats.map(function (s) {
        return (
          '<article class="highlight-card reveal">' +
            '<div class="highlight-card__num">' + esc(s.number) + '</div>' +
            '<h3 class="highlight-card__label">' + esc(s.label) + '</h3>' +
            '<p class="highlight-card__desc">' + formatCopy(s.description) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    const overviewEl = document.getElementById('impact-siwes-overview');
    if (overviewEl && imp.siwesOverview) {
      overviewEl.innerHTML = formatCopy(imp.siwesOverview);
    }

    const hostsEl = document.getElementById('impact-hosts');
    if (hostsEl && imp.placementHosts) {
      hostsEl.innerHTML = imp.placementHosts.map(function (h) {
        const markHtml = h.logo
          ? '<div class="host-card__mark"><img src="' + esc(h.logo) + '" alt="' + esc(h.logoAlt || (h.name + ' logo')) + '" loading="lazy"></div>'
          : '<div class="host-card__mark" aria-hidden="true"><span class="partner-monogram">' + esc(getMonogram(h.name)) + '</span></div>';
        return (
          '<article class="host-card reveal">' +
            '<div class="host-card__header">' +
              '<div>' +
                '<span class="host-card__type">' + esc(h.type) + '</span>' +
                '<h3 class="host-card__name">' + esc(h.name) + '</h3>' +
              '</div>' +
              markHtml +
            '</div>' +
            '<p class="host-card__desc">' + formatCopy(h.description) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    const listEl = document.getElementById('impact-list');
    if (listEl && imp.impactsList) {
      listEl.innerHTML = imp.impactsList.map(function (item) {
        return '<li class="reveal"><span class="impact-checklist__dot" aria-hidden="true"></span><span>' + formatCopy(item) + '</span></li>';
      }).join('');
    }

    const nyscEl = document.getElementById('impact-nysc');
    if (nyscEl && imp.nyscRoadmap) {
      nyscEl.innerHTML =
        '<div>' +
          '<span class="eyebrow">Future Expansion</span>' +
          '<h2>' + esc(imp.nyscRoadmap.title) + '</h2>' +
          '<p>' + formatCopy(imp.nyscRoadmap.summary) + '</p>' +
          '<ul class="timeline-item__highlights" style="margin-top:1rem;color:#EAE3D5;">' +
            imp.nyscRoadmap.highlights.map(function (h) {
              return '<li style="color:#EAE3D5;">' + formatCopy(h) + '</li>';
            }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="hero__actions">' +
          '<a class="btn btn--primary" href="contact.html">Apply or Host a Student</a>' +
        '</div>';
    }
  }

  /* ========================================================================
     6. Boot Sequence
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();

    const page = document.body.getAttribute('data-page');
    if (page === 'home') renderHomePage();
    if (page === 'about') renderAboutPage();
    if (page === 'projects') renderProjectsPage();
    if (page === 'impact') renderImpactPage();
    if (page === 'gallery') renderGalleryPage();
    if (page === 'leadership') renderLeadershipPage();
    if (page === 'contact') renderContactPage();

    renderFooter();
    initReveal();
  });
})();
