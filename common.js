// ========== Scroll Progress Bar ==========
const progressBar = document.querySelector('.progress-bar');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrolled / total) * 100 + '%';
  });
}

// ========== Navigation: transparent → show/hide on scroll direction ==========
const nav = document.querySelector('.nav');
let lastScroll = 0;

if (nav && !nav.classList.contains('scrolled')) {
  window.addEventListener('scroll', () => {
    const current = window.scrollY;

    // Add/remove scrolled class
    if (current > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Hide on scroll down, show on scroll up
    if (current > lastScroll && current > 200) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }

    lastScroll = current;
  });
} else if (nav && nav.classList.contains('scrolled')) {
  // Sub pages: always scrolled, but still hide/show
  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > lastScroll && current > 200) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }
    lastScroll = current;
  });
}

// ========== Hamburger Menu ==========
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ========== Fade-in Animation (IntersectionObserver) ==========
const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

fadeElements.forEach(el => fadeObserver.observe(el));

// ========== Filter Buttons ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('[data-category]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.filter;

    filterItems.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.style.display = '';
        item.style.opacity = '0';
        requestAnimationFrame(() => {
          item.style.transition = 'opacity 0.4s';
          item.style.opacity = '1';
        });
      } else {
        item.style.opacity = '0';
        setTimeout(() => { item.style.display = 'none'; }, 400);
      }
    });
  });
});

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========== Counter Animation ==========
function animateCounter(el) {
  const text = el.textContent;
  const match = text.match(/[\d,]+/);
  if (!match) return;
  const target = parseInt(match[0].replace(/,/g, ''));
  const suffix = text.replace(match[0], '').trim();
  const prefix = text.substring(0, text.indexOf(match[0]));
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(target * eased);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => {
  counterObserver.observe(el);
});
