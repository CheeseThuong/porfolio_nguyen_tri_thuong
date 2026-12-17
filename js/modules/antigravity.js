(function definePortfolioAntigravity(global) {
  'use strict';

  const PALETTE = Object.freeze(['#0f7682', '#0ea5e9', '#64748b', '#2dd4bf']);
  const REPEL_RADIUS = 140;
  const CARD_SELECTOR = '.project-card, .expertise-block, .experience-card, .education-card';

  function initParticleField(prefersReducedMotion, canHover) {
    const hero = document.querySelector('.hero-premium');
    const canvas = document.getElementById('antigravity-canvas');
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = 0;
    let isVisible = true;
    let isTabHidden = document.hidden;
    let resizeTimer = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    function targetCount(w) {
      return w < 768 ? 24 : 66;
    }

    function createParticles(w, h) {
      const count = targetCount(w);
      const list = [];
      for (let i = 0; i < count; i += 1) {
        const isDash = i % 3 !== 0;
        const baseX = Math.random() * w;
        const baseY = Math.random() * h;
        list.push({
          x: baseX,
          y: baseY,
          baseX,
          baseY,
          vx: 0,
          vy: 0,
          isDash,
          size: isDash ? 4.2 + Math.random() * 3.2 : 1.4 + Math.random() * 1.1,
          lineWidth: 1.35 + Math.random() * 0.45,
          angle: Math.random() * Math.PI,
          spin: (Math.random() - 0.5) * 0.0045,
          phase: Math.random() * Math.PI * 2,
          driftSpeed: 0.004 + Math.random() * 0.006,
          driftAmpX: 6 + Math.random() * 10,
          driftAmpY: 8 + Math.random() * 12,
          floatY: -(0.04 + Math.random() * 0.07),
          color: PALETTE[i % PALETTE.length],
          alpha: 0.18 + Math.random() * 0.24
        });
      }
      return list;
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(Math.round(rect.width), 1);
      height = Math.max(Math.round(rect.height), 1);
      dpr = Math.min(global.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
      drawFrame(0, false);
    }

    function drawFrame(time, animate) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (animate) {
          p.baseY += p.floatY;
          if (p.baseY < -20) {
            p.baseY = height + 20;
            p.y = p.baseY;
          }

          const targetX = p.baseX + Math.sin(time * p.driftSpeed + p.phase) * p.driftAmpX;
          const targetY = p.baseY + Math.cos(time * p.driftSpeed * 0.85 + p.phase) * p.driftAmpY;

          // Gentle spring toward weightless home trajectory
          p.vx += (targetX - p.x) * 0.022;
          p.vy += (targetY - p.y) * 0.022;

          // Smooth radial repulsion from cursor
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 0.01 && distSq < REPEL_RADIUS * REPEL_RADIUS) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / REPEL_RADIUS) * 1.45;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.88;
          p.vy *= 0.88;
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.isDash) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.lineWidth;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.size * 0.5, 0);
          ctx.lineTo(p.size * 0.5, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    function step(timestamp) {
      if (!isVisible || isTabHidden || prefersReducedMotion) {
        rafId = 0;
        canvas.dataset.motionState = prefersReducedMotion ? 'static-reduced' : 'paused';
        return;
      }
      drawFrame(timestamp * 0.1, true);
      rafId = global.requestAnimationFrame(step);
    }

    function start() {
      if (prefersReducedMotion) {
        canvas.dataset.motionState = 'static-reduced';
        return;
      }
      if (!rafId && isVisible && !isTabHidden) {
        canvas.dataset.motionState = 'running';
        rafId = global.requestAnimationFrame(step);
      }
    }

    function stop() {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      canvas.dataset.motionState = prefersReducedMotion ? 'static-reduced' : 'paused';
    }

    resize();

    if (canHover && !prefersReducedMotion) {
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
        pointer.active = true;
      }, { passive: true });

      hero.addEventListener('pointerleave', () => {
        pointer.active = false;
      }, { passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      isTabHidden = document.hidden;
      if (isTabHidden) stop();
      else start();
    });

    if ('IntersectionObserver' in global) {
      const heroObserver = new global.IntersectionObserver((entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) start();
        else stop();
      }, { threshold: 0.02 });
      heroObserver.observe(hero);
    }

    global.addEventListener('resize', () => {
      global.clearTimeout(resizeTimer);
      resizeTimer = global.setTimeout(() => {
        resize();
        start();
      }, 150);
    }, { passive: true });

    start();
  }

  function initCardSpotlight(prefersReducedMotion, canHover) {
    if (prefersReducedMotion || !canHover) return;

    let activeCard = null;
    document.addEventListener('pointermove', (event) => {
      const targetEl = event.target instanceof Element ? event.target : event.target?.parentElement;
      const card = targetEl?.closest?.(CARD_SELECTOR) || null;
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove('is-spotlight');
      }
      activeCard = card;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      card.style.setProperty('--mx', `${mx.toFixed(1)}px`);
      card.style.setProperty('--my', `${my.toFixed(1)}px`);
      card.classList.add('is-spotlight');
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      if (activeCard) {
        activeCard.classList.remove('is-spotlight');
        activeCard = null;
      }
    }, { passive: true });
  }

  function initMagneticButtons(prefersReducedMotion, canHover) {
    if (prefersReducedMotion || !canHover) return;

    const buttons = document.querySelectorAll('.hero-cta');
    buttons.forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        const rect = button.getBoundingClientRect();
        const relX = ((event.clientX - rect.left) / Math.max(rect.width, 1)) - 0.5;
        const relY = ((event.clientY - rect.top) / Math.max(rect.height, 1)) - 0.5;
        const magX = Math.max(-3, Math.min(3, relX * 6));
        const magY = Math.max(-3, Math.min(3, relY * 6));
        button.style.setProperty('--mag-x', `${magX.toFixed(2)}px`);
        button.style.setProperty('--mag-y', `${magY.toFixed(2)}px`);
      }, { passive: true });

      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--mag-x', '0px');
        button.style.setProperty('--mag-y', '0px');
      }, { passive: true });
    });
  }

  function init() {
    if (document.documentElement.dataset.antigravityInitialized === 'true') return;
    document.documentElement.dataset.antigravityInitialized = 'true';

    const prefersReducedMotion = global.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const canHover = global.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;

    initParticleField(prefersReducedMotion, canHover);
    initCardSpotlight(prefersReducedMotion, canHover);
    initMagneticButtons(prefersReducedMotion, canHover);
  }

  global.PortfolioAntigravity = Object.freeze({ init });
})(window);
