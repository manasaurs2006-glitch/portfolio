/* =========================================
   MANASA L URS – PORTFOLIO
   script.js
   ========================================= */

'use strict';

/* ---- Preloader ---- */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('hidden');
    setTimeout(() => preloader.remove(), 600);
  }
});

/* ---- Current Year ---- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- Navbar Scroll Effect ---- */
const navbar = document.getElementById('navbar');
function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ---- Active Nav Link on Scroll ---- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function highlightNavLink() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', highlightNavLink, { passive: true });

/* ---- Mobile Hamburger Menu ---- */
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');
const overlay   = createOverlay();

function createOverlay() {
  const div = document.createElement('div');
  div.id = 'nav-overlay';
  Object.assign(div.style, {
    display:    'none',
    position:   'fixed',
    inset:      '0',
    background: 'rgba(0,0,0,0.35)',
    zIndex:     '1040',
    transition: 'opacity 0.3s'
  });
  document.body.appendChild(div);
  return div;
}

function openMenu() {
  navMenu.classList.add('open');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  overlay.style.display = 'block';
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  navMenu.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  overlay.style.display = 'none';
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  navMenu.classList.contains('open') ? closeMenu() : openMenu();
});
overlay.addEventListener('click', closeMenu);

navLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ---- Smooth Scroll ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- Scroll Reveal ---- */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

/* ---- Back To Top ---- */
const backToTopBtn = document.getElementById('back-to-top');
function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}
window.addEventListener('scroll', handleBackToTop, { passive: true });
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- Skill Tag Hover Ripple ---- */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.letterSpacing = '0.5px';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.letterSpacing = '';
  });
});

/* ---- Staggered card entrance animations ---- */
function staggerChildren(selector, parentSelector, delayBase = 0.1) {
  document.querySelectorAll(parentSelector).forEach(parent => {
    const children = parent.querySelectorAll(selector);
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * delayBase}s`;
    });
  });
}
staggerChildren('.about-card',       '.about-grid',        0.12);
staggerChildren('.skill-category',   '.skills-grid',       0.1);
staggerChildren('.project-card',     '.projects-grid',     0.15);
staggerChildren('.achievement-card', '.achievements-grid', 0.12);
staggerChildren('.contact-card',     '.contact-links',     0.12);

/* ---- Leaf parallax on mouse move (hero) ---- */
const heroLeaves = document.querySelectorAll('.leaf');
document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  heroLeaves.forEach((leaf, i) => {
    const depth = (i + 1) * 4;
    leaf.style.transform =
      `translateX(${dx * depth}px) translateY(${dy * depth}px)`;
  });
});

/* ---- Resume button feedback ---- */
document.querySelectorAll('[download]').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.innerHTML;
    this.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Downloading...`;
    setTimeout(() => { this.innerHTML = original; }, 2500);
  });
});
