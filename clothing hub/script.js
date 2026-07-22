/* ============================================================
   HADI CLOTHING HUB — Premium JavaScript
   Author: Creative Director Build
   Version: 1.0
============================================================ */

'use strict';

// ============================================================
// PRODUCT DATA
// ============================================================

const newArrivals = [
  { id: 1,  name: 'Noir Satin Kurta',         category: 'Men',     price: '$148', old: '$185', rating: 4.9, reviews: 124, badge: 'New',     desc: 'Hand-finished satin kurta with subtle gold detailing on the collar and cuffs.', bg: 'linear-gradient(145deg,#0f0c00,#1a1500)' },
  { id: 2,  name: 'Ivory Lawn Co-ord Set',     category: 'Women',   price: '$196', old: '$245', rating: 4.8, reviews: 98,  badge: 'Hot',     desc: 'Three-piece luxury lawn set, hand-embroidered with silver threadwork. Unstitched.', bg: 'linear-gradient(145deg,#0c0f14,#101520)' },
  { id: 3,  name: 'Gold Embroid Sherwani',     category: 'Men',     price: '$380', old: null,   rating: 5.0, reviews: 47,  badge: 'New',     desc: 'Royal sherwani with 22-carat gold zardosi embroidery. Bespoke fit available.', bg: 'linear-gradient(145deg,#120e00,#1a1400)' },
  { id: 4,  name: 'Velvet Anarkali Gown',      category: 'Women',   price: '$224', old: '$280', rating: 4.7, reviews: 83,  badge: 'Sale',    desc: 'Deep plum velvet Anarkali with pearl buttons and churidar-cut palazzo.', bg: 'linear-gradient(145deg,#100815,#1a0d20)' },
  { id: 5,  name: 'Silk Fusion Palazzo',       category: 'Women',   price: '$168', old: '$210', rating: 4.6, reviews: 61,  badge: 'New',     desc: 'Wide-leg palazzo in Japanese silk-cotton blend. Perfect for formal gatherings.', bg: 'linear-gradient(145deg,#080e10,#0c1418)' },
  { id: 6,  name: 'Heritage Khaddar Suit',     category: 'Men',     price: '$135', old: null,   rating: 4.9, reviews: 55,  badge: 'New',     desc: 'Artisan-woven khaddar with heritage block-print motifs, cut for modern tailoring.', bg: 'linear-gradient(145deg,#0a0f05,#101505)' },
  { id: 7,  name: 'Crystal Clutch Bag',        category: 'Accessories', price: '$92', old: '$115', rating: 4.8, reviews: 44, badge: 'Trend', desc: 'Compact evening clutch with Swarovski-inspired crystal embellishment on hard shell.', bg: 'linear-gradient(145deg,#100c00,#181200)' },
  { id: 8,  name: 'Boys Premium Waistcoat Set', category: 'Kids',   price: '$78',  old: '$98',  rating: 4.7, reviews: 36,  badge: 'New',     desc: 'Charming three-piece waistcoat set for boys aged 2–12. Soft cotton lining.', bg: 'linear-gradient(145deg,#050d0f,#080f12)' },
];

const bestSellers = [
  { id: 9,  name: 'Royal Organza Dupatta',     category: 'Women',   price: '$64',  old: null,   rating: 4.9, reviews: 210, badge: 'Trend', ribbon: 'Best Seller', desc: 'Pure organza dupatta with gold-foil border print. Pairs with any formal.', bg: 'linear-gradient(145deg,#0f0b15,#150f1c)' },
  { id: 10, name: 'Monaco Linen Blazer',       category: 'Men',     price: '$285', old: '$345', rating: 4.8, reviews: 178, badge: 'Hot',   ribbon: 'Trending',   desc: 'Tailored ivory linen blazer with double-vent and gold button detailing.', bg: 'linear-gradient(145deg,#0d0d08,#141408)' },
  { id: 11, name: 'Baroque Print Shirt',       category: 'Men',     price: '$112', old: null,   rating: 4.7, reviews: 155, badge: 'New',   ribbon: 'Fan Fave',   desc: 'Baroque-inspired digital print on 120s Egyptian cotton. Slim fit collar.', bg: 'linear-gradient(145deg,#0a0500,#120800)' },
  { id: 12, name: 'Embroidered Kalidaar Suit', category: 'Women',   price: '$310', old: '$388', rating: 5.0, reviews: 143, badge: 'New',   ribbon: 'Top Rated',  desc: 'Kalidaar cut suit with full-body kaamdani work. Available in 6 colourways.', bg: 'linear-gradient(145deg,#060e09,#0a1410)' },
];

// ============================================================
// RENDER PRODUCT CARDS
// ============================================================

function badgeClass(b) {
  if (b === 'New')   return 'badge-new';
  if (b === 'Hot')   return 'badge-hot';
  if (b === 'Sale')  return 'badge-sale';
  if (b === 'Trend') return 'badge-trend';
  return 'badge-new';
}

function starHTML(r) {
  const full  = Math.floor(r);
  const half  = r % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '☆';
  return s;
}

function buildCard(p, isSeller) {
  const ribbon   = isSeller && p.ribbon ? `<div class="seller-ribbon">${p.ribbon}</div>` : '';
  const oldPrice = p.old ? `<span class="price-old">${p.old}</span>` : '';

  return `
    <div class="product-card reveal-up" data-id="${p.id}">
      <div class="product-img-wrap">
        <div class="product-img" style="--p-bg:transparent; background:${p.bg}">
          <span class="product-num-art">${String(p.id).padStart(2,'0')}</span>
        </div>
        <span class="product-badge ${badgeClass(p.badge)}">${p.badge}</span>
        ${ribbon}
        <button class="product-wishlist" data-id="${p.id}" aria-label="Add to wishlist">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div class="product-actions">
          <button class="action-btn action-quick" data-id="${p.id}">Quick View</button>
          <button class="action-btn action-cart"  data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">${p.price}</span>
            ${oldPrice}
          </div>
          <div class="product-rating">
            <span class="stars">${starHTML(p.rating)}</span>
            <span class="rating-num">(${p.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  const naGrid = document.getElementById('newArrivalsGrid');
  const bsGrid = document.getElementById('bestSellersGrid');
  if (naGrid) naGrid.innerHTML = newArrivals.map(p => buildCard(p, false)).join('');
  if (bsGrid) bsGrid.innerHTML = bestSellers.map(p => buildCard(p, true)).join('');
}

// ============================================================
// PARTICLE CANVAS
// ============================================================

function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.22;
      this.vy = (Math.random() - 0.5) * 0.22 - 0.1;
      this.r  = Math.random() * 1.4 + 0.3;
      this.a  = Math.random() * 0.5 + 0.1;
      this.da = (Math.random() * 0.003 + 0.001) * (Math.random() < 0.5 ? 1 : -1);
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.a += this.da;
      if (this.a <= 0 || this.a >= 0.65) this.da *= -1;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,175,55,${this.a})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 90 }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
  loop();
}

// ============================================================
// NAVBAR SCROLL BEHAVIOUR
// ============================================================

function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const annBar    = document.getElementById('announcementBar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 400);

    // Hide announcement bar on scroll
    if (annBar) {
      annBar.style.transform = scrolled ? 'translateY(-100%)' : 'translateY(0)';
      annBar.style.transition = 'transform 0.4s ease';
    }
  }, { passive: true });

  // Back to top
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ============================================================
// HAMBURGER MENU
// ============================================================

function initHamburger() {
  const ham   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!ham || !links) return;

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      ham.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

// ============================================================
// SCROLL REVEAL
// ============================================================

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

// ============================================================
// ANIMATED STAT COUNTERS
// ============================================================

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step     = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, step);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ============================================================
// TESTIMONIALS SLIDER
// ============================================================

function initSlider() {
  const track   = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap= document.getElementById('sliderDots');
  if (!track) return;

  const cards  = track.querySelectorAll('.testimonial-card');
  const total  = cards.length;
  let current  = 0;
  let perView  = getPerView();
  let maxIndex = Math.max(0, total - perView);

  function getPerView() {
    if (window.innerWidth < 600)  return 1;
    if (window.innerWidth < 900)  return 2;
    return 3;
  }

  // Build dots
  function buildDots() {
    dotsWrap.innerHTML = '';
    const dotCount = maxIndex + 1;
    for (let i = 0; i < dotCount; i++) {
      const d = document.createElement('button');
      d.className = 'dot' + (i === current ? ' active' : '');
      d.setAttribute('aria-label', `Slide ${i+1}`);
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function updateDots() {
    dotsWrap.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function getCardWidth() {
    if (!cards.length) return 0;
    const style = window.getComputedStyle(cards[0]);
    return cards[0].offsetWidth + parseInt(style.marginRight || 22, 10);
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, maxIndex));
    const offset = current * (getCardWidth() + 22);
    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(current + 1));

  // Auto-advance
  let autoTimer = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => goTo(current < maxIndex ? current + 1 : 0), 5000);
  });

  window.addEventListener('resize', () => {
    perView  = getPerView();
    maxIndex = Math.max(0, total - perView);
    current  = Math.min(current, maxIndex);
    buildDots();
    goTo(current);
  });

  buildDots();
}

// ============================================================
// WISHLIST TOGGLE
// ============================================================

function initWishlist() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.product-wishlist');
    if (!btn) return;
    btn.classList.toggle('active');
    // Pulse effect
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => btn.style.transform = '', 220);
  });
}

// ============================================================
// CART COUNTER
// ============================================================

let cartCount = 0;
function initCart() {
  const counter = document.querySelector('.cart-count');
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.action-cart')) return;
    cartCount++;
    if (counter) {
      counter.textContent = cartCount;
      counter.style.transform = 'scale(1.5)';
      setTimeout(() => counter.style.transform = '', 250);
    }
  });
}

// ============================================================
// QUICK VIEW MODAL
// ============================================================

const allProducts = [...newArrivals, ...bestSellers];

function openModal(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;

  const overlay = document.getElementById('quickViewModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-product">
      <div class="modal-img" style="background:${p.bg}">
        <span style="font-family:'Cinzel',serif;font-size:80px;font-weight:900;color:rgba(212,175,55,0.10)">${String(p.id).padStart(2,'0')}</span>
      </div>
      <div class="modal-info">
        <p class="modal-category">${p.category}</p>
        <h2 class="modal-name">${p.name}</h2>
        <div class="modal-rating">
          <span class="stars" style="color:#D4AF37;letter-spacing:2px">${starHTML(p.rating)}</span>
          <span style="font-size:11px;color:#B8B8B8;margin-left:6px">${p.rating} · ${p.reviews} reviews</span>
        </div>
        <p class="modal-price">${p.price}${p.old ? ` <span style="font-size:14px;color:#B8B8B8;font-family:'Poppins',sans-serif;text-decoration:line-through">${p.old}</span>` : ''}</p>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-actions">
          <button class="btn btn-gold action-cart" data-id="${p.id}" style="justify-content:center">Add to Cart</button>
          <button class="btn btn-ghost" style="justify-content:center" onclick="document.getElementById('quickViewModal').classList.remove('open')">Continue Shopping</button>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('open');
}

function initModal() {
  const overlay   = document.getElementById('quickViewModal');
  const closeBtn  = document.getElementById('modalClose');

  closeBtn && closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay  && overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.action-quick');
    if (!btn) return;
    openModal(parseInt(btn.dataset.id, 10));
  });

  // Card click
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    if (e.target.closest('button')) return; // Don't open on button clicks
    openModal(parseInt(card.dataset.id, 10));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay && overlay.classList.remove('open');
  });
}

// ============================================================
// NEWSLETTER SUBMIT
// ============================================================

function handleNewsletter(e) {
  e.preventDefault();
  const success = document.getElementById('nlSuccess');
  const form    = e.target;
  form.style.display = 'none';
  if (success) success.classList.add('visible');
}

// ============================================================
// BUTTON RIPPLE EFFECT
// ============================================================

function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position:absolute;
        left:${x}px;top:${y}px;
        width:0;height:0;
        background:rgba(255,255,255,0.2);
        border-radius:50%;
        transform:translate(-50%,-50%);
        animation:ripple-anim 0.6s ease-out forwards;
        pointer-events:none;
      `;
      btn.style.position = 'relative';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

// Inject ripple keyframe
(function injectRippleCSS() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ripple-anim {
      to { width:220px; height:220px; opacity:0; }
    }
  `;
  document.head.appendChild(style);
})();

// ============================================================
// MOUSE SPOTLIGHT EFFECT
// ============================================================

function initSpotlight() {
  // Subtle glow that follows mouse on hero
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const spot = document.createElement('div');
  spot.style.cssText = `
    position:absolute;
    width:500px;height:500px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%);
    pointer-events:none;
    transform:translate(-50%,-50%);
    transition:left 0.3s ease,top 0.3s ease;
    z-index:1;
  `;
  hero.appendChild(spot);

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    spot.style.left = (e.clientX - rect.left) + 'px';
    spot.style.top  = (e.clientY - rect.top)  + 'px';
  });
}

// ============================================================
// ACTIVE NAV LINK ON SCROLL
// ============================================================

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ============================================================
// SMOOTH ANCHOR SCROLLING
// ============================================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 90; // account for nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ============================================================
// RE-OBSERVE DYNAMIC CARDS AFTER RENDER
// ============================================================

function reobserveReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.product-card.reveal-up').forEach(el => observer.observe(el));
}

// ============================================================
// GALLERY ITEMS — ADD DECORATIVE CONTENT
// ============================================================

function decorateGallery() {
  const labels = ['Summer Luxe', 'Gold Hour', 'Evening Edit', 'Pret 2025', 'Bridal', 'Casual Couture'];
  document.querySelectorAll('.gallery-placeholder').forEach((el, i) => {
    el.style.position = 'relative';
    const label = document.createElement('div');
    label.style.cssText = `
      position:absolute;bottom:14px;left:14px;
      font-family:'Montserrat',sans-serif;
      font-size:9.5px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;
      color:rgba(212,175,55,0.5);pointer-events:none;
    `;
    label.textContent = labels[i] || '';
    el.appendChild(label);
  });
}

// ============================================================
// INIT ALL
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initParticles();
  initNavbar();
  initHamburger();
  initScrollReveal();
  initCounters();
  initSlider();
  initWishlist();
  initCart();
  initModal();
  initRipple();
  initSpotlight();
  initActiveNav();
  initSmoothScroll();
  decorateGallery();

  // Re-observe cards that were injected dynamically
  setTimeout(reobserveReveal, 50);
});
