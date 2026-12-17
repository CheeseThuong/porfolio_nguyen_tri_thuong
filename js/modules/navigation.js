(function definePortfolioNavigation(global) {
  'use strict';

  function getHashTarget(hash) {
    if (!hash || hash === '#') return null;

    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  function init() {
    if (document.documentElement.dataset.navigationInitialized === 'true') return;
    document.documentElement.dataset.navigationInitialized = 'true';

    const prefersReducedMotion = global.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const nav = document.querySelector('.navbar');
    const menu = document.getElementById('navbarNav');
    const menuToggle = document.querySelector('.navbar-toggler');
    const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
    const sections = navLinks
      .map((link) => getHashTarget(link.getAttribute('href')))
      .filter(Boolean);
    const sectionIdSet = new Set(sections.map((section) => section.id));

    const backToTop = document.createElement('button');
    backToTop.className = 'floating-control back-to-top';
    backToTop.type = 'button';
    backToTop.setAttribute('aria-label', global.PortfolioI18n?.t?.('back_to_top_aria') || 'Về đầu trang');
    backToTop.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
    document.body.append(backToTop);

    global.PortfolioI18n?.onChange?.(() => {
      backToTop.setAttribute('aria-label', global.PortfolioI18n?.t?.('back_to_top_aria') || 'Về đầu trang');
    });

    let activeSectionId = null;
    let scrollFrame = 0;
    let scrollLockId = null;
    let scrollIdleTimer = 0;
    let scrollMaxTimer = 0;

    function clearScrollLock() {
      scrollLockId = null;
      if (scrollIdleTimer) {
        global.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = 0;
      }
      if (scrollMaxTimer) {
        global.clearTimeout(scrollMaxTimer);
        scrollMaxTimer = 0;
      }
    }

    function releaseScrollLock() {
      clearScrollLock();
      updateScrollState({ replaceHash: false });
    }

    function scheduleScrollIdleRelease(delayMs = 220) {
      if (!scrollLockId) return;
      if (scrollIdleTimer) global.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = global.setTimeout(releaseScrollLock, delayMs);
    }

    function lockScrollSpy(sectionId) {
      clearScrollLock();
      scrollLockId = sectionId;
      setActiveSection(sectionId);
      const initialIdle = prefersReducedMotion ? 120 : 520;
      const maxHold = prefersReducedMotion ? 250 : 1800;
      scrollIdleTimer = global.setTimeout(releaseScrollLock, initialIdle);
      scrollMaxTimer = global.setTimeout(releaseScrollLock, maxHold);
    }

    function setActiveSection(sectionId, { replaceHash = false } = {}) {
      if (sectionId === activeSectionId && !replaceHash) return;

      activeSectionId = sectionId;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      if (!replaceHash) return;

      const nextHash = sectionId ? `#${sectionId}` : '#top';
      if (global.location.hash !== nextHash) {
        try {
          const url = new URL(global.location.href);
          url.hash = nextHash;
          global.history.replaceState(null, '', url.toString());
        } catch {
          global.history.replaceState(null, '', nextHash);
        }
      }
    }

    function getSectionInView() {
      const docHeight = document.documentElement.scrollHeight;
      const isAtBottom = global.scrollY + global.innerHeight >= docHeight - 48;
      if (isAtBottom && sections.length) {
        return sections[sections.length - 1];
      }

      const navHeight = nav?.offsetHeight || 64;
      const scrollPosition = global.scrollY + navHeight + 28;
      let currentSection = null;

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) currentSection = section;
      });

      return currentSection;
    }

    function updateScrollState({ replaceHash = true } = {}) {
      const isPastScrollThreshold = global.scrollY > 420;
      backToTop.classList.toggle('is-visible', isPastScrollThreshold);
      nav?.classList.toggle('navbar-scrolled', global.scrollY > 32);

      if (scrollLockId) {
        setActiveSection(scrollLockId);
        return;
      }

      const currentSection = getSectionInView();
      setActiveSection(currentSection?.id ?? null, { replaceHash });
    }

    function scheduleScrollUpdate() {
      if (scrollLockId) {
        scheduleScrollIdleRelease(220);
      }
      if (scrollFrame) return;
      scrollFrame = global.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateScrollState();
      });
    }

    function closeMobileMenu({ restoreFocus = false } = {}) {
      if (!menu?.classList.contains('show')) return;

      menuToggle?.setAttribute('aria-expanded', 'false');

      if (global.bootstrap?.Collapse) {
        const collapse = global.bootstrap.Collapse.getInstance(menu)
          || new global.bootstrap.Collapse(menu, { toggle: false });
        menu.addEventListener('hidden.bs.collapse', () => {
          menuToggle?.setAttribute('aria-expanded', 'false');
          if (restoreFocus) menuToggle?.focus({ preventScroll: true });
        }, { once: true });
        collapse.hide();
        menu.classList.remove('show');
        menuToggle?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) menuToggle?.focus({ preventScroll: true });
      } else {
        menu.classList.remove('show');
        menuToggle?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) menuToggle?.focus({ preventScroll: true });
      }
    }

    backToTop.addEventListener('click', () => {
      clearScrollLock();
      try {
        const url = new URL(global.location.href);
        url.hash = '#top';
        global.history.pushState(null, '', url.toString());
      } catch {
        global.history.pushState(null, '', '#top');
      }
      setActiveSection(null);
      global.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });

    global.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    global.addEventListener('scrollend', () => {
      if (scrollLockId) releaseScrollLock();
    }, { passive: true });
    global.addEventListener('resize', scheduleScrollUpdate, { passive: true });

    // Handle navbar links and in-page anchor links pointing to tracked sections
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute('href');
      const target = getHashTarget(href);
      if (!target) return;

      link.addEventListener('click', (event) => {
        const isTrackedSection = sectionIdSet.has(target.id);
        const isNavLink = navLinks.includes(link);

        if (isTrackedSection) {
          event.preventDefault();
          target.querySelectorAll('.js-reveal').forEach((element) => element.classList.add('is-revealed'));
          if (isNavLink) {
            closeMobileMenu({ restoreFocus: false });
          }

          lockScrollSpy(target.id);

          try {
            const url = new URL(global.location.href);
            url.hash = `#${target.id}`;
            global.history.pushState(null, '', url.toString());
          } catch {
            global.history.pushState(null, '', `#${target.id}`);
          }

          // Calculate clean target Y after mobile menu collapses
          global.requestAnimationFrame(() => {
            const navHeight = nav?.offsetHeight || 64;
            const targetTop = Math.max(0, target.getBoundingClientRect().top + global.scrollY - navHeight - 12);
            global.scrollTo({
              top: targetTop,
              behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
          });
        } else if (isNavLink) {
          closeMobileMenu({ restoreFocus: true });
        }
      });
    });

    function handleEscape(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      closeMobileMenu({ restoreFocus: true });
    }

    if (menuToggle && menu) {
      menuToggle.addEventListener('click', () => {
        if (global.bootstrap?.Collapse) return;
        const isOpen = menu.classList.toggle('show');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    document.addEventListener('keydown', handleEscape, { capture: true });
    menuToggle?.addEventListener('keydown', handleEscape);
    menu?.addEventListener('keydown', handleEscape);

    global.matchMedia?.('(min-width: 992px)').addEventListener?.('change', (event) => {
      if (event.matches) closeMobileMenu();
    });

    function synchronizeHashTarget() {
      const target = getHashTarget(global.location.hash);
      if (!target) {
        clearScrollLock();
        global.requestAnimationFrame(() => updateScrollState({ replaceHash: false }));
        return;
      }

      if (scrollLockId === target.id) {
        setActiveSection(target.id);
        return;
      }

      if (sectionIdSet.has(target.id)) {
        lockScrollSpy(target.id);
      }

      global.requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        global.requestAnimationFrame(() => {
          updateScrollState({ replaceHash: false });
        });
      });
    }

    global.addEventListener('hashchange', synchronizeHashTarget);
    global.addEventListener('popstate', synchronizeHashTarget);

    if (global.location.hash) {
      synchronizeHashTarget();
    } else {
      global.requestAnimationFrame(() => updateScrollState({ replaceHash: true }));
    }
  }

  global.PortfolioNavigation = Object.freeze({ init });
})(window);
