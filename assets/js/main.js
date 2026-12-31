(function () {
  "use strict";

  const header = document.querySelector('#header');
  const toggleBtn = document.querySelector('.header-toggle');
  const toggleIcon = toggleBtn.querySelector('i');

  /**
   * Mobile sidebar toggle
   */
  function setMenu(open) {
    header.classList.toggle('header-show', open);
    toggleIcon.className = open ? 'bi bi-x' : 'bi bi-list';
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggleBtn.addEventListener('click', () => setMenu(!header.classList.contains('header-show')));
  document.querySelectorAll('#navmenu a, .header .logo').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
  });

  /**
   * Scroll-to-top button
   */
  const scrollTop = document.querySelector('.scroll-top');
  function toggleScrollTop() {
    scrollTop.classList.toggle('active', window.scrollY > 100);
  }

  /**
   * Nav scrollspy
   */
  const navLinks = [...document.querySelectorAll('.navmenu a')];
  function navScrollspy() {
    const position = window.scrollY + 200;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
      navLinks.forEach((link, i) => link.classList.toggle('active', i === navLinks.length - 1));
      return;
    }
    navLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      if (!section) return;
      const inView = position >= section.offsetTop && position < section.offsetTop + section.offsetHeight;
      link.classList.toggle('active', inView);
    });
  }

  document.addEventListener('scroll', () => {
    toggleScrollTop();
    navScrollspy();
  }, { passive: true });
  toggleScrollTop();
  navScrollspy();

  /**
   * Footer year
   */
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Scroll animations
   */
  if (window.AOS) {
    AOS.init({ duration: 600, easing: 'ease-out', once: true, disable: reduceMotion });
  }

  /**
   * Typed roles in the hero
   */
  const typedEl = document.querySelector('.typed');
  if (typedEl && window.Typed && !reduceMotion) {
    new Typed('.typed', {
      strings: typedEl.dataset.typedItems.split(',').map(s => s.trim()),
      loop: true,
      typeSpeed: 90,
      backSpeed: 45,
      backDelay: 2000
    });
  }
})();
