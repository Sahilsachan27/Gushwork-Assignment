/**
 * script.js – Mangalam HDPE Pipes Product Page
 *
 * Features:
 * 1. Sticky header – appears when scrolling beyond first fold, hides on scroll up
 * 2. Main carousel – prev/next arrows + thumbnail navigation with zoom-on-hover
 * 3. Applications carousel – side-scroll with prev/next
 * 4. Process tabs – tabbed content switcher
 * 5. FAQ accordion
 * 6. Mobile nav hamburger toggle
 * 7. Scroll-reveal animations for sections
 */

/* ──────────────────────────────────────────────────────────────────
   1. STICKY HEADER
   Shows when user scrolls past the hero section (first fold).
   Hides when scrolling back towards the top.
   ────────────────────────────────────────────────────────────────── */
(function initStickyHeader() {
  const stickyHeader = document.getElementById('stickyHeader');
  const hero = document.getElementById('hero');

  let lastScrollY = window.scrollY;
  let heroBottom = 0;

  function updateHeroBottom() {
    heroBottom = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 600;
  }

  updateHeroBottom();
  window.addEventListener('resize', updateHeroBottom);

  window.addEventListener('scroll', function () {
    const currentY = window.scrollY;
    const scrollingDown = currentY > lastScrollY;

    if (currentY > heroBottom && scrollingDown) {
      // Past first fold and scrolling down → show sticky header
      stickyHeader.classList.add('visible');
    } else if (currentY <= heroBottom || !scrollingDown) {
      // Back near top or scrolling up → hide sticky header
      stickyHeader.classList.remove('visible');
    }

    lastScrollY = currentY;
  }, { passive: true });
})();


/* ──────────────────────────────────────────────────────────────────
   2. MAIN IMAGE CAROUSEL
   • Prev/Next arrow navigation
   • Thumbnail click navigation
   • Auto-advance every 4 seconds
   • Pause on hover
   • Zoom preview on slide hover (handled via CSS)
   ────────────────────────────────────────────────────────────────── */
(function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.carousel__slide');
  const thumbs = document.querySelectorAll('.carousel__thumb');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoPlayInterval;

  /** Move carousel to given index */
  function goTo(index) {
    // Clamp to valid range
    currentIndex = (index + slides.length) % slides.length;

    // Move the track
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update active states on slides
    slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));

    // Update active state on thumbnails
    thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
  }

  function next() { goTo(currentIndex + 1); }
  function prev() { goTo(currentIndex - 1); }

  // Arrow buttons
  prevBtn && prevBtn.addEventListener('click', function () { prev(); resetAutoPlay(); });
  nextBtn && nextBtn.addEventListener('click', function () { next(); resetAutoPlay(); });

  // Thumbnail clicks
  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      const idx = parseInt(thumb.dataset.index, 10);
      goTo(idx);
      resetAutoPlay();
    });
  });

  // Touch / swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', function (e) {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? next() : prev();
      resetAutoPlay();
    }
  }, { passive: true });

  // Auto-play
  function startAutoPlay() {
    autoPlayInterval = setInterval(next, 4000);
  }
  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  const carouselEl = document.getElementById('carousel');
  carouselEl && carouselEl.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
  carouselEl && carouselEl.addEventListener('mouseleave', startAutoPlay);

  // Keyboard navigation (when carousel is focused/hovered)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { prev(); resetAutoPlay(); }
    if (e.key === 'ArrowRight') { next(); resetAutoPlay(); }
  });

  // Initialise
  goTo(0);
  startAutoPlay();
})();


/* ──────────────────────────────────────────────────────────────────
   3. APPLICATIONS CAROUSEL (horizontal scroll)
   ────────────────────────────────────────────────────────────────── */
(function initAppsCarousel() {
  const track = document.getElementById('appsTrack');
  const prevBtn = document.getElementById('appPrev');
  const nextBtn = document.getElementById('appNext');

  if (!track) return;

  // Scroll by one card width
  function scrollByCard(direction) {
    const card = track.querySelector('.app-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 16; // gap
    track.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  }

  prevBtn && prevBtn.addEventListener('click', () => scrollByCard(-1));
  nextBtn && nextBtn.addEventListener('click', () => scrollByCard(1));
})();


/* ──────────────────────────────────────────────────────────────────
   4. PROCESS TABS
   ────────────────────────────────────────────────────────────────── */
(function initProcessTabs() {
  const tabs = document.querySelectorAll('.process-tab');
  const titleEl = document.getElementById('processTitle');
  const descEl = document.getElementById('processDesc');
  const imgEl = document.getElementById('processImg');

  const content = {
    raw: {
      title: 'High-Grade Raw Material Selection',
      desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
      img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80'
    },
    extrusion: {
      title: 'Precision Extrusion Process',
      desc: 'State-of-the-art single-screw extruders melt and homogenise the PE100 compound, forcing it through a precision die to form a continuous pipe profile.',
      img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&q=80'
    },
    cooling: {
      title: 'Controlled Cooling System',
      desc: 'A water bath with precisely calibrated temperature zones rapidly cools the extruded pipe, locking in dimensional accuracy and material properties.',
      img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&q=80'
    },
    sizing: {
      title: 'Vacuum Sizing & Calibration',
      desc: 'Vacuum calibration sleeves maintain exact outer diameters while the pipe is still semi-molten, ensuring tight tolerances across every metre.',
      img: 'https://images.unsplash.com/photo-1530973428-5bf2db2e4d71?w=500&q=80'
    },
    quality: {
      title: 'Rigorous Quality Control',
      desc: 'In-line ultrasonic wall-thickness gauges and diameter lasers monitor every pipe continuously. Statistical process control flags any deviation instantly.',
      img: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=500&q=80'
    },
    marking: {
      title: 'Permanent Identification Marking',
      desc: 'Inkjet or laser marking systems imprint batch number, production date, diameter, pressure class, and standard conformance on the pipe surface.',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80'
    },
    cutting: {
      title: 'Precise Cutting to Length',
      desc: 'Automated flying saws cut the pipe to customer-specified lengths with minimal material loss and perfectly square ends ready for jointing.',
      img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80'
    },
    packaging: {
      title: 'Secure Packaging & Dispatch',
      desc: 'Pipes are bundled, wrapped, and palletised according to international shipping standards, protecting them during transit and storage.',
      img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&q=80'
    }
  };

  if (!tabs.length || !titleEl) return;

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const key = tab.dataset.tab;
      const data = content[key];
      if (!data) return;

      // Fade out then in
      titleEl.style.opacity = '0';
      descEl.style.opacity = '0';
      imgEl.style.opacity = '0';

      setTimeout(function () {
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        imgEl.src = data.img;
        titleEl.style.opacity = '1';
        descEl.style.opacity = '1';
        imgEl.style.opacity = '1';
      }, 200);
    });
  });

  // Apply transition to elements
  [titleEl, descEl, imgEl].forEach(el => {
    if (el) el.style.transition = 'opacity 0.2s ease';
  });
})();


/* ──────────────────────────────────────────────────────────────────
   5. FAQ ACCORDION
   ────────────────────────────────────────────────────────────────── */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-q');
    const icon = item.querySelector('.faq-icon');

    btn && btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(function (i) {
        i.classList.remove('open');
        const ic = i.querySelector('.faq-icon');
        if (ic) ic.innerHTML = '&#8744;'; // ∨
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        if (icon) icon.innerHTML = '&#8743;'; // ∧
      }
    });
  });
})();


/* ──────────────────────────────────────────────────────────────────
   6. MOBILE HAMBURGER MENU
   ────────────────────────────────────────────────────────────────── */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    const open = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open.toString());
    hamburger.innerHTML = open ? '&#10005;' : '&#9776;';
  });

  // Close menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.innerHTML = '&#9776;';
    });
  });
})();


/* ──────────────────────────────────────────────────────────────────
   7. SCROLL-REVEAL ANIMATIONS
   Uses IntersectionObserver to reveal elements as they enter viewport.
   ────────────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  // Elements to animate
  const revealSelectors = [
    '.section-title',
    '.section-sub',
    '.feature-card',
    '.portfolio-card',
    '.testimonial-card',
    '.specs-table-wrap',
    '.process-content',
    '.resource-item',
    '.faq-item',
    '.app-card',
    '.hero__info',
    '.carousel-wrapper'
  ];

  const allReveal = document.querySelectorAll(revealSelectors.join(', '));

  allReveal.forEach(function (el) {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  allReveal.forEach(function (el) { observer.observe(el); });
})();


/* ──────────────────────────────────────────────────────────────────
   8. SMOOTH ANCHOR SCROLL (accounting for fixed nav height)
   ────────────────────────────────────────────────────────────────── */
(function initSmoothScroll() {
  const NAV_HEIGHT = 68;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
