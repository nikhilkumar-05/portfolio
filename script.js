/* =========================================
   NIKHIL KUMAR PORTFOLIO — script.js
   GSAP animations · Typing effect · Cursor · Scroll
   ========================================= */

// ─── GSAP Plugin ──────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ─── Custom Cursor ────────────────────────
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.05, ease: 'none' });
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  gsap.set(cursorFollower, { x: followerX, y: followerY });
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor grow on hover
document.querySelectorAll('a, button, .skill-cat, .project-card, .dsa-card, .ach-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursorFollower, { width: 56, height: 56, opacity: 0.2, duration: 0.25 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursorFollower, { width: 36, height: 36, opacity: 0.35, duration: 0.25 });
  });
});

// ─── Navbar Shrink on Scroll ──────────────
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const sy = window.scrollY;

  if (sy > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = sy;
}, { passive: true });

// ─── Active Nav Link ──────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + window.innerHeight / 3;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(l => { l.classList.toggle('active', l.dataset.section === id); });
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

// ─── Mobile Menu ─────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(l => {
  l.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ─── Scroll Reveal (Intersection Observer) ─
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ─── DSA Progress Bars ────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.dsa-fill');
      if (fill) {
        const targetWidth = fill.dataset.width + '%';
        gsap.to(fill, { width: targetWidth, duration: 1.4, ease: 'power2.out', delay: 0.2 });
      }
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.dsa-card').forEach(card => barObserver.observe(card));

// ─── Typing Animation ─────────────────────
const roles = [
  'real-time apps.',
  'MERN solutions.',
  'scalable backends.',
  'interactive UIs.',
  'full-stack products.',
];

const typingEl = document.getElementById('typing-text');
let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const TYPING_SPEED   = 75;
const DELETING_SPEED = 40;
const PAUSE_AFTER    = 1800;
const PAUSE_BEFORE   = 300;

function typeLoop() {
  const current = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, PAUSE_AFTER);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex  = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, PAUSE_BEFORE);
      return;
    }
  }

  setTimeout(typeLoop, isDeleting ? DELETING_SPEED : TYPING_SPEED);
}
typeLoop();

// ─── Hero GSAP Entrance ───────────────────
const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTL
  .to('#hero-badge',   { opacity: 1, y: 0, duration: 0.6 }, 0.2)
  .to('#hero-title',   { opacity: 1, y: 0, duration: 0.8 }, 0.45)
  .to('#hero-role',    { opacity: 1, y: 0, duration: 0.7 }, 0.65)
  .to('#hero-tagline', { opacity: 1, y: 0, duration: 0.7 }, 0.8)
  .to('#hero-actions', { opacity: 1, y: 0, duration: 0.6 }, 0.95)
  .to('#hero-stats',   { opacity: 1, y: 0, duration: 0.6 }, 1.1)
  .to('.hero-tech-row',{ opacity: 1, y: 0, duration: 0.6 }, 1.25)
  .to('.scroll-hint',  { opacity: 1, duration: 0.8 }, 1.6);

// ─── Project Card Tilt Effect ─────────────
document.querySelectorAll('.project-card').forEach(card => {
  const rect = () => card.getBoundingClientRect();

  card.addEventListener('mousemove', (e) => {
    const r = rect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    gsap.to(card, {
      rotateY: x * 5,
      rotateX: -y * 5,
      transformPerspective: 800,
      duration: 0.4,
      ease: 'power2.out',
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' });
  });
});

// ─── Skill Tag Stagger ────────────────────
document.querySelectorAll('.skill-cat').forEach(cat => {
  ScrollTrigger.create({
    trigger: cat,
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo(cat.querySelectorAll('.sc-tags span'), 
        { opacity: 0, scale: 0.85, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, stagger: 0.06, ease: 'back.out(1.4)' }
      );
    },
    once: true,
  });
});

// ─── Achievement Stagger ──────────────────
ScrollTrigger.create({
  trigger: '.achievements-grid',
  start: 'top 82%',
  onEnter: () => {
    gsap.fromTo('.ach-item',
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power2.out' }
    );
  },
  once: true,
});

// ─── Stats Counter Animation ──────────────
// (stat values are text here; just a subtle number increase for "3+")
ScrollTrigger.create({
  trigger: '.hero-stats',
  start: 'top 80%',
  once: true,
  onEnter: () => {},
});

// ─── About Card tilt ─────────────────────
const aboutCard = document.getElementById('about-card');
if (aboutCard) {
  aboutCard.addEventListener('mousemove', (e) => {
    const r = aboutCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    gsap.to(aboutCard, {
      rotateY: x * 8, rotateX: -y * 8,
      transformPerspective: 600,
      duration: 0.4, ease: 'power2.out',
    });
  });
  aboutCard.addEventListener('mouseleave', () => {
    gsap.to(aboutCard, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' });
  });
}

// ─── Smooth section entrance via GSAP ScrollTrigger ──
gsap.utils.toArray('.section-heading').forEach(heading => {
  gsap.fromTo(heading,
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0 0% 0 0)',
      duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: heading, start: 'top 85%', once: true },
    }
  );
});
