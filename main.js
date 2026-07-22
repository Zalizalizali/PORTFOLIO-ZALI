/* ═══════════════════════════════════════════════
   ZALI R. PORTFOLIO — MAIN JS
   Cursor · Nav · Scroll Reveal · Skill Bars
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ── */
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower) {
    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    // Smooth follower
    function animFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top  = fy + 'px';
      requestAnimationFrame(animFollower);
    }
    animFollower();

    // Hover effects
    document.querySelectorAll('a, button, .project-card, .service-card, .filter-btn, .contact-item').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(2)';
        cursor.style.background = 'transparent';
        cursor.style.border = '1px solid var(--accent)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        cursor.style.background = 'var(--accent)';
        cursor.style.border = 'none';
      });
    });
  }

  /* ── NAV SCROLL ── */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* ── SCROLL REVEAL ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  function observeReveal() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      revealObserver.observe(el);
    });
  }

  // Initial observe (static elements)
  observeReveal();

  // Re-observe after project grid updates
  const gridObserver = new MutationObserver(() => observeReveal());
  const grid = document.getElementById('projetsGrid');
  if (grid) gridObserver.observe(grid, { childList: true });

  /* ── SKILL BARS ── */
  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.bar-fill').forEach(bar => {
          const width = bar.dataset.w;
          bar.style.width = width + '%';
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const skillsSection = document.querySelector('.skills-bars');
  if (skillsSection) skillObserver.observe(skillsSection);

  /* ── ADD REVEAL CLASS TO SECTIONS ── */
  const revealTargets = [
    '.manifeste-grid',
    '.services-grid .service-card',
    '.projets-header',
    '.apropos-grid',
    '.timeline-item',
    '.about-story',
    '.contact-inner',
  ];

  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 3)}`);
      }
    });
  });

  // Trigger again after adding classes
  setTimeout(observeReveal, 100);

  /* ── SMOOTH ANCHOR OFFSET ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = nav ? nav.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── ACTIVE NAV LINK ── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* ── HERO SCROLL SCALE (subtle parallax) ── */
  const heroSection = document.getElementById('hero');
  const heroPhotoWrap = document.getElementById('heroPhotoWrap');
  const heroBgName = document.getElementById('heroBgName');

  if (heroSection && heroPhotoWrap) {
    let ticking = false;

    function updateHeroScale() {
      const rect = heroSection.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);

      const photoScale = 1 + progress * 0.30;
      const nameScale = 1 - progress * 0.08;

      heroPhotoWrap.style.transform = `translateX(-60%) scale(${photoScale})`;
      if (heroBgName) {
        heroBgName.style.transform = `translateX(-50%) scale(${nameScale})`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHeroScale);
        ticking = true;
      }
    }, { passive: true });

    updateHeroScale();
  }

});
