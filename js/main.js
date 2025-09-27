// Mobile nav toggle
const toggleButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggleButton && navLinks) {
  toggleButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Subtle parallax for hero elements
const parallaxElements = document.querySelectorAll('[data-depth]');
if (parallaxElements.length) {
  const handleParallax = (e) => {
    const { innerWidth: w, innerHeight: h } = window;
    const x = (e.clientX - w / 2) / w;
    const y = (e.clientY - h / 2) / h;
    parallaxElements.forEach((el) => {
      const depth = parseFloat(el.getAttribute('data-depth') || '0');
      el.style.transform = `translate3d(${x * depth * 30}px, ${y * depth * 30}px, 0)`;
    });
  };
  window.addEventListener('mousemove', handleParallax);
}

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => observer.observe(el));
}


