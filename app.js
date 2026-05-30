'use strict';

// === NAV: scroll behaviour + mobile menu ===
const nav      = document.getElementById('nav');
const burger   = document.getElementById('navBurger');
const navMenu  = document.getElementById('navMenu');

function updateNav() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

burger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close nav when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Close nav on outside tap
document.addEventListener('click', e => {
  if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !burger.contains(e.target)) {
    navMenu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});

// === REVEAL ON SCROLL (Intersection Observer) ===
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => observer.observe(el));

// === SMOOTH SCROLL for anchor links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// === CONTACT FORM ===
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!form.checkValidity()) {
    // Find first invalid field and focus it
    const firstInvalid = form.querySelector(':invalid');
    if (firstInvalid) {
      firstInvalid.focus();
      firstInvalid.style.borderColor = '#DC2626';
      firstInvalid.addEventListener('input', () => {
        firstInvalid.style.borderColor = '';
      }, { once: true });
    }
    return;
  }

  submitBtn.setAttribute('aria-busy', 'true');
  submitBtn.querySelector('span').textContent = 'Sending…';

  // Simulate async submission
  await new Promise(res => setTimeout(res, 1400));

  submitBtn.setAttribute('aria-busy', 'false');
  submitBtn.hidden = true;
  formSuccess.hidden = false;
  formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  form.reset();
});

// Real-time validation feedback (on blur)
form.querySelectorAll('input[required], select[required]').forEach(field => {
  field.addEventListener('blur', () => {
    if (!field.validity.valid) {
      field.style.borderColor = '#DC2626';
    } else {
      field.style.borderColor = '';
    }
  });
  field.addEventListener('input', () => {
    if (field.validity.valid) field.style.borderColor = '';
  });
});

// === PARALLAX: hero image subtle shift on scroll ===
const heroImg = document.querySelector('.hero__img');
if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${y * 0.18}px)`;
    }
  }, { passive: true });
}

// === MARQUEE: pause on hover / focus ===
const marqueeTrack = document.querySelector('.marquee__track');
if (marqueeTrack) {
  const strip = marqueeTrack.closest('.marquee-strip');
  strip.addEventListener('mouseenter', () => marqueeTrack.style.animationPlayState = 'paused');
  strip.addEventListener('mouseleave', () => marqueeTrack.style.animationPlayState = 'running');
}
