/* =============================================
   Nav: scroll state
   ============================================= */
const nav = document.getElementById('nav');

function updateNavScrolled() {
  if (window.scrollY > 10) {
    nav.classList.add('nav--scrolled');
  } else {
    nav.classList.remove('nav--scrolled');
  }
}

window.addEventListener('scroll', updateNavScrolled, { passive: true });
updateNavScrolled();

/* =============================================
   Nav: active link via IntersectionObserver
   ============================================= */
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle(
            'nav__link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  },
  {
    rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim()} 0px -60% 0px`,
    threshold: 0,
  }
);

document.querySelectorAll('section[id]').forEach((section) => {
  sectionObserver.observe(section);
});

/* =============================================
   Nav: mobile hamburger
   ============================================= */
const navToggle = document.getElementById('nav-toggle');
const navLinksContainer = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('nav--open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close on nav link click
navLinksContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav__link')) {
    nav.classList.remove('nav--open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (
    nav.classList.contains('nav--open') &&
    !nav.contains(e.target)
  ) {
    nav.classList.remove('nav--open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});
