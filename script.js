// ==========================================================================
// SETUP
// ==========================================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ==========================================================================
// NAVBAR: scroll shadow + active link tracking
// ==========================================================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('main section[id], .hero[id]');
const navLinks = document.querySelectorAll('[data-nav]');
const backToTop = document.getElementById('backToTop');

function onScroll(){
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  toggleBackToTop();
  updateActiveLink();
}

function updateActiveLink(){
  let current = sections[0]?.id;
  const offset = 140;
  sections.forEach(section => {
    const top = section.offsetTop - offset;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ==========================================================================
// MOBILE MENU
// ==========================================================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu(){
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

// ==========================================================================
// SMOOTH SCROLL for in-page anchors (native scroll-behavior already handles
// most of this; this ensures focus moves for accessibility)
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const targetId = anchor.getAttribute('href');
    if (targetId.length < 2) return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

// ==========================================================================
// SCROLL REVEAL (Intersection Observer)
// ==========================================================================
const revealTargets = document.querySelectorAll('.reveal, .skill-pill');

if (prefersReducedMotion) {
  revealTargets.forEach(el => el.classList.add('in-view'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));
}

// ==========================================================================
// HERO ROLE TYPING ANIMATION
// ==========================================================================
const roles = ['Java Developer', 'Full Stack Developer', 'Software Developer'];
const typedEl = document.getElementById('typedRole');

function typeLoop(){
  if (prefersReducedMotion || !typedEl) return;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick(){
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        return setTimeout(tick, 1600);
      }
      return setTimeout(tick, 65);
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        return setTimeout(tick, 300);
      }
      return setTimeout(tick, 32);
    }
  }
  tick();
}
typeLoop();

// ==========================================================================
// BACK TO TOP
// ==========================================================================
function toggleBackToTop(){
  backToTop.classList.toggle('visible', window.scrollY > 480);
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

// ==========================================================================
// CONTACT FORM (front-end only — replace action with real endpoint later)
// ==========================================================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    formStatus.textContent = 'Please fill in every field before sending.';
    return;
  }

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  formStatus.textContent = 'Sending...';

  // Placeholder: wire this up to a real backend or form service (e.g. Formspree).
  setTimeout(() => {
    formStatus.textContent = `Thanks, ${contactForm.name.value.split(' ')[0]}! Your message has been noted — I'll reply soon.`;
    contactForm.reset();
    submitBtn.disabled = false;
  }, 700);
});
