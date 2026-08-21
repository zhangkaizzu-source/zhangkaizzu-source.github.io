const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const email = '20210220043@fudan.edu.cn';

const setHeaderState = () => header.classList.toggle('scrolled', window.scrollY > 12);
setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
  }
});

document.querySelectorAll('[data-print]').forEach((button) => {
  button.addEventListener('click', () => {
    const details = document.querySelector('.all-publications');
    details?.setAttribute('open', '');
    window.print();
  });
});

const copyButton = document.querySelector('[data-copy-email]');
copyButton?.addEventListener('click', async () => {
  copyButton.textContent = 'Copying…';
  const modernCopy = navigator.clipboard?.writeText
    ? navigator.clipboard.writeText(email).then(() => true).catch(() => false)
    : Promise.resolve(false);
  let copied = await Promise.race([
    modernCopy,
    new Promise((resolve) => window.setTimeout(() => resolve(false), 600))
  ]);

  if (!copied) {
    const fallback = document.createElement('textarea');
    fallback.value = email;
    fallback.setAttribute('readonly', '');
    fallback.style.position = 'fixed';
    fallback.style.opacity = '0';
    document.body.appendChild(fallback);
    fallback.select();
    copied = document.execCommand('copy');
    fallback.remove();
  }

  copyButton.textContent = copied ? 'Email copied' : 'Select email above';
  window.setTimeout(() => { copyButton.textContent = 'Copy email'; }, 2200);
});

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px' });
  reveals.forEach((element) => observer.observe(element));
} else {
  reveals.forEach((element) => element.classList.add('visible'));
}
