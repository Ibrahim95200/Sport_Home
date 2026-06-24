/* ============================================
   ELITEFITHOME – INTERACTIVE SCRIPTS
   ============================================ */

// ---- HEADER SCROLL EFFECT ----
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 50
    ? '0 4px 24px rgba(0,0,0,0.12)'
    : '0 2px 16px rgba(0,0,0,0.05)';
});

// ---- MOBILE MENU ----
function toggleMenu() {
  const nav = document.getElementById('nav');
  const btn = document.getElementById('menuToggle');
  nav.classList.toggle('open');
  btn.textContent = nav.classList.contains('open') ? '✕' : '☰';
}

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('nav').classList.remove('open');
    document.getElementById('menuToggle').textContent = '☰';
  });
});

// ---- LANGUAGE TOGGLE ----
let currentLang = 'fr';
const translations = {
  fr: {
    heroTitle: 'TRANSFORME<br/><span class="accent">TON CORPS</span><br/>CHEZ TOI.',
    heroSub: 'Plus besoin de salle de sport. Nos équipements premium te permettent de t\'entraîner chez toi — <strong>moins cher, plus efficace, à ton rythme.</strong>',
    heroCta1: 'Voir les produits →',
    heroCta2: 'Pourquoi EliteFit ?',
  },
  en: {
    heroTitle: 'TRANSFORM<br/><span class="accent">YOUR BODY</span><br/>AT HOME.',
    heroSub: 'No more gym memberships. Our premium equipment lets you train at home — <strong>cheaper, more effective, on your schedule.</strong>',
    heroCta1: 'Shop now →',
    heroCta2: 'Why EliteFit?',
  }
};

function toggleLang() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  document.querySelector('.lang-switch').textContent = currentLang === 'fr' ? 'FR / EN' : 'EN / FR';
}

// ---- CART MANAGEMENT ----
let cartCount = 0;

function addToCart(btn, productName) {
  cartCount++;
  document.querySelector('.cart-count').textContent = cartCount;

  const toast = document.getElementById('cartToast');
  document.getElementById('toastMsg').textContent = `"${productName}" ajouté au panier ✓`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- PRODUCT FILTER ----
function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.product-card').forEach(card => {
    if (category === 'all' || card.dataset.cat === category) {
      card.classList.remove('hidden');
      card.style.animation = 'fadeIn 0.35s ease';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ---- FAQ ACCORDION ----
function toggleFaq(item) {
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Inscrit !';
  btn.style.background = '#2eb872';
  input.value = '';
  setTimeout(() => {
    btn.textContent = 'S\'inscrire';
    btn.style.background = '';
  }, 4000);
}

// ---- SCROLL REVEAL ANIMATIONS ----
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.product-card, .cat-card, .blog-card, .testi-card, .why-item, .faq-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ---- SMOOTH ANCHOR SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
