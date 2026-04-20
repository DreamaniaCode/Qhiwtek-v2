/* ============================================
   QHIWTEK — Landing Page Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- State ---
  let currentLang = 'fr';

  // --- DOM Elements ---
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const langToggle = document.getElementById('langToggle');
  const langBtns = langToggle.querySelectorAll('.lang-btn');
  const body = document.body;

  // ============================================
  // LANGUAGE SWITCHING
  // ============================================
  function switchLanguage(lang) {
    currentLang = lang;
    const isArabic = lang === 'ar';

    // Update body direction and font
    if (isArabic) {
      body.classList.add('rtl');
      document.documentElement.setAttribute('lang', 'ar');
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      body.classList.remove('rtl');
      document.documentElement.setAttribute('lang', 'fr');
      document.documentElement.setAttribute('dir', 'ltr');
    }

    // Update all translatable elements
    document.querySelectorAll('[data-fr][data-ar]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        el.textContent = text;
      }
    });

    // Update active lang button
    langBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Store preference
    try {
      localStorage.setItem('prima-lang', lang);
    } catch (e) {
      // localStorage not available
    }
  }

  // Language toggle click handlers
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchLanguage(btn.dataset.lang);
    });
  });

  // Restore saved language
  try {
    const savedLang = localStorage.getItem('prima-lang');
    if (savedLang && (savedLang === 'fr' || savedLang === 'ar')) {
      switchLanguage(savedLang);
    }
  } catch (e) {
    // localStorage not available
  }

  // ============================================
  // NAVBAR SCROLL EFFECT
  // ============================================
  let lastScrollY = 0;

  function handleScroll() {
    const scrollY = window.scrollY;

    // Add/remove scrolled class
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ============================================
  // MOBILE NAVIGATION
  // ============================================
  function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('active');
    body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    navOverlay.classList.remove('active');
    body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close menu on nav link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ============================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // SCROLL ANIMATIONS (IntersectionObserver)
  // ============================================
  const fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    fadeElements.forEach(el => fadeObserver.observe(el));
  } else {
    // Fallback: show all elements
    fadeElements.forEach(el => el.classList.add('visible'));
  }

  // ============================================
  // FAQ ACCORDION
  // ============================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherAnswer = other.querySelector('.faq-answer');
          otherAnswer.style.maxHeight = '0';
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('active');
        answer.style.maxHeight = '0';
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ============================================
  // WHATSAPP FLOAT VISIBILITY
  // ============================================
  const whatsappFloat = document.getElementById('whatsappFloat');

  function handleWhatsAppVisibility() {
    if (window.scrollY > 300) {
      whatsappFloat.style.opacity = '1';
      whatsappFloat.style.transform = 'scale(1)';
      whatsappFloat.style.pointerEvents = 'auto';
    } else {
      whatsappFloat.style.opacity = '0';
      whatsappFloat.style.transform = 'scale(0.5)';
      whatsappFloat.style.pointerEvents = 'none';
    }
  }

  // Initial state
  whatsappFloat.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
  whatsappFloat.style.opacity = '0';
  whatsappFloat.style.transform = 'scale(0.5)';
  whatsappFloat.style.pointerEvents = 'none';

  window.addEventListener('scroll', handleWhatsAppVisibility, { passive: true });

  // ============================================
  // PRODUCT CARD HOVER EFFECTS (for touch)
  // ============================================
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    card.addEventListener('touchstart', function () {
      productCards.forEach(c => c.classList.remove('touch-hover'));
      this.classList.add('touch-hover');
    }, { passive: true });
  });

  // ============================================
  // COUNTER ANIMATION (for pricing)
  // ============================================
  function animateCounters() {
    const priceElements = document.querySelectorAll('.price-current');

    priceElements.forEach(el => {
      if (el.dataset.animated) return;

      const text = el.textContent.trim();
      const match = text.match(/(\d+)/);
      if (!match) return;

      const target = parseInt(match[1]);
      const currency = text.replace(/\d+/, '').trim();
      let current = 0;
      const duration = 1000;
      const increment = target / (duration / 16);

      el.dataset.animated = 'true';

      function updateCounter() {
        current += increment;
        if (current >= target) {
          current = target;
          el.innerHTML = `${target} <span class="price-currency">${currency}</span>`;
          return;
        }
        el.innerHTML = `${Math.floor(current)} <span class="price-currency">${currency}</span>`;
        requestAnimationFrame(updateCounter);
      }

      updateCounter();
    });
  }

  // Trigger counter animation when comparison section is visible
  const comparisonSection = document.getElementById('comparison');
  if (comparisonSection) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(animateCounters, 300);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    counterObserver.observe(comparisonSection);
  }

  // ============================================
  // PARALLAX EFFECT ON HERO (subtle)
  // ============================================
  const heroBg = document.querySelector('.hero-bg img');

  if (heroBg && window.matchMedia('(min-width: 768px)').matches) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.15}px)`;
      }
    }, { passive: true });
  }

  // ============================================
  // PRELOAD CRITICAL IMAGES
  // ============================================
  const criticalImages = [
    'assets_v2/hero_group.png',
    'assets_v2/lifestyle_moroccan.png'
  ];

  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // ============================================
  // INITIAL SCROLL CHECK
  // ============================================
  handleScroll();
  handleWhatsAppVisibility();
});
