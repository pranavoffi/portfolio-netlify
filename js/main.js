/* =============================================
   Pranav Anand Portfolio — main.js
   ============================================= */

// ── BODY VISIBILITY — must be FIRST ─────────────────────
// Fix for Android/iOS black screen bug where body stays at opacity:0
(function showBody() {
  document.body.style.opacity = '1';
  document.body.classList.add('page-visible');
  setTimeout(() => {
    document.body.style.opacity = '1';
    document.body.classList.add('page-visible');
  }, 400);
})();

// Fix back-button bfcache restoring opacity:0 state
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    document.body.classList.remove('page-leaving');
    document.body.classList.add('page-visible');
    document.body.style.opacity = '1';
  }
});

// ── LOADER ──────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
    document.body.style.overflow = 'auto';
    // Kick off hero reveals after loader
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade').forEach(el => {
      if (isInViewport(el)) triggerReveal(el);
    });
  }, 2000);
});

// ── NAV SCROLL ──────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER ───────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  document.body.style.position = isOpen ? 'fixed' : '';
  document.body.style.width    = isOpen ? '100%'  : '';
});
document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.width    = '';
  });
});

// ── TYPED TEXT ──────────────────────────────
const roles = [
  'Junior AI Engineer',
  'LLM Systems Builder',
  'Multi-Agent Architect',
  'RAG Pipeline Engineer',
  'Generative AI Developer'
];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.querySelector('.typed-text');
function type() {
  const current = roles[ri];
  if (deleting) {
    typedEl.textContent = current.slice(0, ci--);
    if (ci < 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(type, 500); return; }
    setTimeout(type, 50);
  } else {
    typedEl.textContent = current.slice(0, ci++);
    if (ci > current.length) { deleting = true; setTimeout(type, 2000); return; }
    setTimeout(type, 80);
  }
}
setTimeout(type, 2500);

// ── SCROLL REVEAL ────────────────────────────
function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
}
function triggerReveal(el) {
  el.classList.add('revealed');
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      triggerReveal(entry.target);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade')
  .forEach(el => revealObserver.observe(el));

// ── ACTIVE NAV LINK on scroll ─────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + id ? 'var(--text)' : '';
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => observer.observe(s));

// ── SMOOTH ANCHOR SCROLL ──────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── SKILL TAG STAGGER ─────────────────────────
document.querySelectorAll('.skill-group').forEach(group => {
  const tags = group.querySelectorAll('.skill-tags span');
  tags.forEach((tag, i) => {
    tag.style.transitionDelay = `${i * 30}ms`;
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(6px)';
    tag.style.transition = `opacity 0.4s ease ${i * 30}ms, transform 0.4s ease ${i * 30}ms, background 0.3s, border-color 0.3s, color 0.3s`;
  });
});

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-tags span').forEach(tag => {
        tag.style.opacity = '1';
        tag.style.transform = 'translateY(0)';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-group').forEach(g => skillObserver.observe(g));

// ── PROJECT CARD TILT ─────────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transformStyle = 'preserve-3d';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── ABOUT CARDS INTERACTIVE ───────────────────
document.querySelectorAll('.about-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'rgba(0,212,255,0.3)';
    card.style.boxShadow = '0 8px 30px rgba(0,212,255,0.1)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
    card.style.boxShadow = '';
  });
});

// ── COUNTER ANIMATION ─────────────────────────
function animateCounter(el, target, suffix = '') {
  const isFloat = String(target).includes('.');
  const duration = 1500;
  const start = performance.now();
  const startVal = 0;
  function step(ts) {
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = startVal + (target - startVal) * ease;
    el.textContent = (isFloat ? val.toFixed(2) : Math.floor(val)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(el => {
        const text = el.textContent.trim();
        if (text === '3+') animateCounter(el, 3, '+');
        else if (text === '8.44') animateCounter(el, 8.44, '');
        else if (text === 'Top 6') { /* static */ }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.about-stats');
if (statsEl) statsObserver.observe(statsEl);

console.log('%c Pranav Anand — AI Engineer Portfolio ', 'background:#00d4ff;color:#080810;font-family:monospace;font-weight:bold;padding:8px 16px;border-radius:4px;');
console.log('%c Built with precision & passion ', 'color:#7b5ea7;font-family:monospace;padding:4px;');
