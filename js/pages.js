/* ===== SHARED PAGE JS ===== */

// ── BODY VISIBILITY — must be FIRST ─────────────────────
// Immediately make body visible. This fixes the black screen bug on Android/iOS
// where CSS animations on body fail or the back-forward cache restores opacity:0.
(function showBody() {
  // Belt-and-suspenders: both direct style AND class
  document.body.style.opacity = '1';
  document.body.classList.add('page-visible');
  // Re-assert on DOMContentLoaded in case browser resets inline styles
  document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
    document.body.classList.add('page-visible');
  });
  // Final nuclear fallback after 500ms
  setTimeout(() => {
    document.body.style.opacity = '1';
    document.body.classList.add('page-visible');
  }, 500);
})();

// Nav scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    // Prevent background scroll when menu open — works on iOS too
    document.body.style.overflow = isOpen ? 'hidden' : '';
    document.body.style.position = isOpen ? 'fixed' : '';
    document.body.style.width = isOpen ? '100%' : '';
  });
  document.querySelectorAll('.mob-link').forEach(l => {
    l.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    });
  });
}

// Active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mob-link').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-fade');
revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transition = `opacity 0.7s ease ${el.style.getPropertyValue('--delay') || '0s'}, transform 0.7s ease ${el.style.getPropertyValue('--delay') || '0s'}`;
});
const ro = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      ro.unobserve(e.target);
    }
  });
}, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => ro.observe(el));

// Immediate reveal for elements already in viewport
setTimeout(() => {
  revealEls.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('revealed');
  });
}, 80);

// HARD FALLBACK: after 1.2s, force-reveal ALL elements regardless of viewport
// Prevents content from being permanently invisible if IntersectionObserver
// fails or is slow on low-end Android devices
setTimeout(() => {
  revealEls.forEach(el => el.classList.add('revealed'));
}, 1200);

// Project filter (projects page)
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.proj-full-card').forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.style.transition = 'opacity 0.3s, transform 0.3s';
        card.style.opacity = match ? '1' : '0.2';
        card.style.transform = match ? '' : 'scale(0.97)';
        card.style.pointerEvents = match ? '' : 'none';
      });
    });
  });
}

// Project card tilt
document.querySelectorAll('.proj-full-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    card.style.transform = `translateY(-6px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.transformStyle = 'preserve-3d';
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

// Skill pills stagger
document.querySelectorAll('.skill-page-group').forEach(group => {
  const pills = group.querySelectorAll('.skill-pill');
  pills.forEach((pill, i) => {
    pill.style.opacity = '0'; pill.style.transform = 'translateY(8px)';
    pill.style.transition = `opacity 0.4s ease ${i * 25}ms, transform 0.4s ease ${i * 25}ms, background 0.3s, border-color 0.3s, color 0.3s`;
  });
  const so = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      pills.forEach(p => { p.style.opacity = '1'; p.style.transform = 'none'; });
      so.disconnect();
    }
  }, { threshold: 0.15 });
  so.observe(group);
});

// Contact form
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending...'; btn.disabled = true;
    setTimeout(() => {
      form.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'block';
    }, 1200);
  });
}

console.log('%c Pranav Anand — AI Engineer ', 'background:#00d4ff;color:#080810;font-family:monospace;font-weight:bold;padding:6px 14px;border-radius:4px;');

// ── PAGE TRANSITION on link click ─────────────────────
// IMPORTANT: We use a CSS class rather than inline style.opacity so the
// browser's back-forward cache doesn't restore a permanently invisible body.
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('https') || href.startsWith('tel') || href.includes('wa.me') || href.endsWith('.pdf')) return;
  link.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.remove('page-visible');
    document.body.classList.add('page-leaving');
    setTimeout(() => { window.location.href = href; }, 280);
  });
});

// Reset body visibility when page is restored from bfcache (back button)
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    // Page was restored from back-forward cache
    document.body.classList.remove('page-leaving');
    document.body.classList.add('page-visible');
    document.body.style.opacity = '1';
  }
});
