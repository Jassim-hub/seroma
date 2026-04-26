/* =============================================
   SEROMA CHRISTIAN HIGH SCHOOL - Main JS
   Features: Slideshow, Form Validation,
   Dynamic Content, Gallery Filter, Accordion,
   Back To Top, Navbar, Animated Counters
   ============================================= */

// ---- NAVBAR HAMBURGER ----
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('show');
    });
    // Close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('show');
      });
    });
  }

  // Active nav link
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // ---- BACK TO TOP ----
  const btn = document.getElementById('backToTop');
  if (btn) {
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 400);
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- SLIDESHOW ----
  initSlideshow();

  // ---- GALLERY FILTER ----
  initGalleryFilter();

  // ---- ACCORDION ----
  initAccordion();

  // ---- FORM VALIDATION ----
  initForms();

  // ---- ANIMATED COUNTERS ----
  initCounters();

  // ---- LIGHTBOX ----
  initLightbox();

  // ---- DYNAMIC ANNOUNCEMENT TICKER ----
  initTicker();
});

// ---- SLIDESHOW ----
function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function showSlide(n) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function startAuto() { timer = setInterval(() => showSlide(current + 1), 4500); }
  function stopAuto() { clearInterval(timer); }

  startAuto();

  const prevBtn = document.getElementById('slidePrev');
  const nextBtn = document.getElementById('slideNext');
  if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); showSlide(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); showSlide(current + 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { stopAuto(); showSlide(i); startAuto(); });
  });
}

// ---- GALLERY FILTER ----
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.remove('hide');
          item.style.animation = 'fadeIn 0.4s ease';
        } else {
          item.classList.add('hide');
        }
      });
    });
  });
}

// ---- ACCORDION ----
function initAccordion() {
  document.querySelectorAll('.acc-header').forEach(header => {
    header.addEventListener('click', () => {
      const isOpen = header.classList.contains('open');
      // Close all
      document.querySelectorAll('.acc-header').forEach(h => {
        h.classList.remove('open');
        h.nextElementSibling.classList.remove('open');
      });
      // Open clicked if it was closed
      if (!isOpen) {
        header.classList.add('open');
        header.nextElementSibling.classList.add('open');
      }
    });
  });
}

// ---- FORM VALIDATION ----
function initForms() {
  // Contact Form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'cName', msg: 'Please enter your full name.' },
        { id: 'cEmail', msg: 'Please enter a valid email address.', type: 'email' },
        { id: 'cSubject', msg: 'Please enter a subject.' },
        { id: 'cMessage', msg: 'Please write a message.' }
      ];

      fields.forEach(f => {
        const input = document.getElementById(f.id);
        const err = document.getElementById(f.id + 'Err');
        if (!input) return;
        const v = input.value.trim();
        let ok = v.length > 0;
        if (f.type === 'email') ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        if (!ok) {
          input.classList.add('error');
          if (err) { err.textContent = f.msg; err.classList.add('show'); }
          valid = false;
        } else {
          input.classList.remove('error');
          if (err) err.classList.remove('show');
        }
      });

      if (valid) {
        const success = document.getElementById('contactSuccess');
        if (success) success.classList.add('show');
        contactForm.reset();
        setTimeout(() => success.classList.remove('show'), 5000);
      }
    });

    // Live clear errors on input
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const err = document.getElementById(input.id + 'Err');
        if (err) err.classList.remove('show');
      });
    });
  }

  // Registration Form
  const regForm = document.getElementById('regForm');
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'rFirstName', msg: 'First name is required.' },
        { id: 'rLastName', msg: 'Last name is required.' },
        { id: 'rDOB', msg: 'Date of birth is required.' },
        { id: 'rGender', msg: 'Please select a gender.' },
        { id: 'rClass', msg: 'Please select entry class.' },
        { id: 'rParentName', msg: "Parent/guardian's name is required." },
        { id: 'rPhone', msg: 'Phone number is required.' },
        { id: 'rEmail', msg: 'A valid email is required.', type: 'email' },
        { id: 'rPrevSchool', msg: 'Previous school name is required.' }
      ];

      fields.forEach(f => {
        const input = document.getElementById(f.id);
        const err = document.getElementById(f.id + 'Err');
        if (!input) return;
        const v = input.value.trim();
        let ok = v.length > 0;
        if (f.type === 'email') ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        if (!ok) {
          input.classList.add('error');
          if (err) { err.textContent = f.msg; err.classList.add('show'); }
          valid = false;
        } else {
          input.classList.remove('error');
          if (err) err.classList.remove('show');
        }
      });

      if (valid) {
        const success = document.getElementById('regSuccess');
        const name = document.getElementById('rFirstName').value;
        if (success) {
          success.innerHTML = `✅ Thank you, <strong>${name}</strong>! Your application has been received. We will contact you within 5 business days. <em>God bless you.</em>`;
          success.classList.add('show');
          regForm.reset();
          success.scrollIntoView({ behavior: 'smooth' });
          setTimeout(() => success.classList.remove('show'), 8000);
        }
      }
    });

    regForm.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('change', () => {
        input.classList.remove('error');
        const err = document.getElementById(input.id + 'Err');
        if (err) err.classList.remove('show');
      });
    });
  }
}

// ---- ANIMATED COUNTERS ----
function initCounters() {
  const counters = document.querySelectorAll('.count-up');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString() + suffix;
          if (current >= target) clearInterval(interval);
        }, 25);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ---- LIGHTBOX ----
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lbClose = document.getElementById('lbClose');
  const lbCaption = document.getElementById('lbCaption');
  const lbContent = document.getElementById('lbEmoji');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const emoji = item.querySelector('.gallery-placeholder')?.firstChild?.textContent || '🏫';
      const title = item.querySelector('.gallery-overlay h4')?.textContent || '';
      if (lbContent) lbContent.textContent = emoji;
      if (lbCaption) lbCaption.textContent = title;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLB() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  if (lbClose) lbClose.addEventListener('click', closeLB);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });
}

// ---- DYNAMIC ANNOUNCEMENT TICKER ----
function initTicker() {
  const ticker = document.getElementById('announcementTicker');
  if (!ticker) return;

  const announcements = [
    '📢 Term II 2025 begins on 5th May 2025 — All students to report by 4:00 PM',
    '🏆 Seroma wins Regional Music, Dance & Drama Championship 2024 — Congratulations!',
    '📝 UCE & UACE Registration deadline: 30th April 2025',
    '⚽ Inter-house Sports Day: 15th May 2025 — Come support your house!',
    '🎓 Open Day & Admissions: Every first Saturday of the month — Parents welcome',
    '📖 Chapel service every Wednesday at 10:00 AM — All students compulsory',
  ];

  let idx = 0;
  function show() {
    ticker.style.opacity = '0';
    setTimeout(() => {
      ticker.textContent = announcements[idx];
      ticker.style.opacity = '1';
      idx = (idx + 1) % announcements.length;
    }, 400);
  }
  ticker.style.transition = 'opacity 0.4s ease';
  show();
  setInterval(show, 4000);
}
