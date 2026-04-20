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

    // Update Document Title
    if (isArabic) {
      document.title = "Qhiwtek — مطاحن قهوة كهربائية ممتازة في المغرب";
    } else {
      document.title = "Qhiwtek — Moulins à Café Électriques Premium au Maroc | مطاحن القهوة";
    }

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
  // CART SYSTEM
  // ============================================
  let cart = [];
  
  // DOM Elements for Cart
  const cartToggle = document.getElementById('cartToggle');
  const cartOverlay = document.getElementById('cartOverlay');
  const closeCart = document.getElementById('closeCart');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartCountBadge = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartSummary = document.getElementById('cartSummary');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutSuccess = document.getElementById('checkoutSuccess');
  const successWaLink = document.getElementById('successWaLink');

  // Load cart from localStorage
  function loadCart() {
    try {
      const savedCart = localStorage.getItem('qhiwtek-cart');
      if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
      }
    } catch (e) {
      console.warn('Could not load cart', e);
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('qhiwtek-cart', JSON.stringify(cart));
    } catch (e) {
      console.warn('Could not save cart', e);
    }
  }

  function updateCartUI() {
    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountBadge.textContent = totalItems;
    cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';

    // Clear and re-render items
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart-msg">
          <p data-fr="Votre panier est vide" data-ar="سلة التسوق فارغة">${currentLang === 'fr' ? 'Votre panier est vide' : 'سلة التسوق فارغة'}</p>
          <a href="#comparison" class="btn btn-outline btn-sm" data-fr="Voir les produits" data-ar="عرض المنتجات" id="browseProducts">${currentLang === 'fr' ? 'Voir les produits' : 'عرض المنتجات'}</a>
        </div>
      `;
      cartSummary.style.display = 'none';
      document.getElementById('browseProducts')?.addEventListener('click', () => cartOverlay.classList.remove('active'));
    } else {
      let html = '';
      let total = 0;

      cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
              <h4>${item.name}</h4>
              <div class="cart-item-price">${item.price} DH</div>
              <div class="cart-qty-controls">
                <button class="qty-btn minus" data-name="${item.name}">-</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn plus" data-name="${item.name}">+</button>
              </div>
            </div>
            <button class="cart-item-remove" data-name="${item.name}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        `;
      });
      cartItemsContainer.innerHTML = html;
      cartTotalEl.textContent = total;
      cartSummary.style.display = 'block';

      // Add listeners
      cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(btn.dataset.name));
      });

      cartItemsContainer.querySelectorAll('.qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => updateQuantity(btn.dataset.name, 1));
      });

      cartItemsContainer.querySelectorAll('.qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => updateQuantity(btn.dataset.name, -1));
      });
    }
  }

  function updateQuantity(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
      item.quantity += delta;
      if (item.quantity <= 0) {
        removeFromCart(name);
      } else {
        saveCart();
        updateCartUI();
      }
    }
  }

  function addToCart(name, price, image) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ name, price: parseInt(price), image, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    cartOverlay.classList.add('active');
    
    // Quick animation trigger for badge
    cartCountBadge.classList.remove('bounce');
    void cartCountBadge.offsetWidth; // Trigger reflow
    cartCountBadge.classList.add('bounce');
  }

  function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    updateCartUI();
  }

  // Event Listeners for Overlay
  cartToggle.addEventListener('click', () => {
    cartOverlay.classList.add('active');
    checkoutSuccess.classList.remove('active');
    setTimeout(() => {
      checkoutSuccess.style.display = 'none';
      document.querySelector('.cart-content').style.display = 'flex';
    }, 300);
  });

  closeCart.addEventListener('click', () => {
    cartOverlay.classList.remove('active');
  });

  cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) cartOverlay.classList.remove('active');
  });

  // Attach Add to Cart to buttons
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const { name, price, image } = btn.dataset;
      addToCart(name, price, image);
    });
  });

  // Hero CTA and Final CTA simply open the cart
  document.getElementById('heroCta')?.addEventListener('click', () => {
    cartOverlay.classList.add('active');
  });

  document.querySelectorAll('.open-cart-only').forEach(btn => {
    btn.addEventListener('click', () => {
      cartOverlay.classList.add('active');
    });
  });

  // Handle Checkout Form
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: document.getElementById('fullName').value,
      address: document.getElementById('address').value,
      city: document.getElementById('city').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value || 'N/A'
    };

    // Calculate total and items list
    let itemsText = '';
    let total = 0;
    cart.forEach(item => {
      itemsText += `- ${item.name} x${item.quantity} : ${item.price * item.quantity} DH\n`;
      total += item.price * item.quantity;
    });

    // Construct WhatsApp message
    const waPhone = '212638273545';
    const message = `سلام Qhiwtek! ☕\nطلب جديد (Commande Qhiwtek)\n\n👤 الاسم (Nom): ${formData.name}\n📍 العنوان (Adresse): ${formData.address}\n🏙️ المدينة (Ville): ${formData.city}\n📞 الهاتف (Tél): ${formData.phone}\n📧 البريد (Email): ${formData.email}\n\n📦 الطلبية (Commande):\n${itemsText}\n💰 المجموع (Total): ${total} DH`;
    
    const waLink = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
    
    // Clear cart and show success
    cart = [];
    saveCart();
    updateCartUI();
    
    // Show success state
    document.querySelector('.cart-content').style.display = 'none';
    checkoutSuccess.style.display = 'flex';
    setTimeout(() => {
      checkoutSuccess.classList.add('active');
    }, 10);
    successWaLink.href = waLink;
    
    // Open WhatsApp after a short delay
    setTimeout(() => {
      window.open(waLink, '_blank');
    }, 1500);
  });

  // Initial load
  loadCart();

  // Update scroll and visibility
  handleScroll();
  handleWhatsAppVisibility();
});
