'use strict';

// Navigation, accessible interactions and motion preferences.
document.documentElement.classList.add('has-js');
const navigation = document.querySelector('#navigation');
const mobileQuery = window.matchMedia('(max-width: 620px)');
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
let effectsPaused = false;
const motionAllowed = () => !motionQuery.matches && !effectsPaused;

function focusSection(event) {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (!mobileQuery.matches) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
}

navigation.addEventListener('click', focusSection);

// Observe once: no scroll handler per card and no permanently hidden content.
let revealObserver;
const revealElements = document.querySelectorAll('.reveal');
function syncReveals() {
  revealObserver?.disconnect();
  revealElements.forEach((element) => element.classList.remove('is-pending'));
  if (!motionAllowed() || !('IntersectionObserver' in window)) return;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('is-pending');
      entry.target.dataset.revealed = 'true';
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => {
    if (element.dataset.revealed || element.getBoundingClientRect().top < window.innerHeight) return;
    element.classList.add('is-pending');
    revealObserver.observe(element);
  });
}
syncReveals();
motionQuery.addEventListener('change', syncReveals);

const sectionLinks = [...navigation.querySelectorAll('a')];
const sections = sectionLinks.map((link) => document.getElementById(link.hash.slice(1)));
const header = document.querySelector('.site-header');
let scrollFrame = 0;

function updateScroll() {
  scrollFrame = 0;
  const offset = header.offsetHeight + Math.min(120, window.innerHeight * 0.15);
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= offset) current = section;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }
  sectionLinks.forEach((link) => {
    if (link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate, { passive: true });
window.addEventListener('load', requestScrollUpdate);
updateScroll();

// Follow the mouse across the viewport and keep touch gestures on the portraits.
const portraits = document.querySelectorAll('[data-parallax]');
let portraitFrame = 0;

function resetPortrait() {
  window.cancelAnimationFrame(portraitFrame);
  portraits.forEach((portrait) => {
    portrait.style.removeProperty('--shift-x');
    portrait.style.removeProperty('--shift-y');
  });
}

function movePortrait(horizontal, vertical) {
  const x = Math.min(1, Math.max(0, horizontal)) - 0.5;
  const y = Math.min(1, Math.max(0, vertical)) - 0.5;
  window.cancelAnimationFrame(portraitFrame);
  portraitFrame = window.requestAnimationFrame(() => {
    portraits.forEach((portrait) => {
      portrait.style.setProperty('--shift-x', `${(x * 38).toFixed(2)}px`);
      portrait.style.setProperty('--shift-y', `${(y * 26).toFixed(2)}px`);
    });
  });
}

window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || !finePointerQuery.matches || !motionAllowed()) return;
  movePortrait(event.clientX / window.innerWidth, event.clientY / window.innerHeight);
}, { passive: true });

portraits.forEach((portrait) => {
  portrait.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' || !motionAllowed() || (event.pointerType === 'touch' && !event.isPrimary)) return;

    const { left, top, width, height } = portrait.getBoundingClientRect();
    movePortrait((event.clientX - left) / width, (event.clientY - top) / height);
  }, { passive: true });

  ['pointerleave', 'pointerup', 'pointercancel'].forEach((type) => {
    portrait.addEventListener(type, (event) => {
      if (event.pointerType !== 'mouse') resetPortrait();
    });
  });
});
document.documentElement.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse') resetPortrait();
});
window.addEventListener('blur', resetPortrait);
motionQuery.addEventListener('change', resetPortrait);
finePointerQuery.addEventListener('change', resetPortrait);

const copyButton = document.querySelector('.copy-email');
const copyLabel = copyButton.querySelector('.copy-label');
const copyStatus = document.querySelector('#copy-status');
let copyTimer;
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    window.clearTimeout(copyTimer);
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyLabel.textContent = 'E-mail copiado';
      copyStatus.textContent = 'Pronto! Cole o e-mail onde preferir.';
    } catch {
      copyLabel.textContent = 'Copiar e-mail';
      copyStatus.textContent = 'Não foi possível copiar. Use o endereço logo abaixo dos botões.';
    }
    copyTimer = window.setTimeout(() => {
      copyLabel.textContent = 'Copiar e-mail';
      copyStatus.textContent = '';
    }, 4500);
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();

// The visitor can pause continuous decoration independently of OS preferences.
const effectsToggle = document.querySelector('#effects-toggle');
effectsToggle.hidden = false;
function syncEffectsToggle() {
  const reduced = motionQuery.matches;
  effectsToggle.disabled = reduced;
  effectsToggle.setAttribute('aria-pressed', String(effectsPaused || reduced));
  effectsToggle.querySelector('.effects-label').textContent = reduced
    ? 'Movimento reduzido'
    : effectsPaused ? 'Retomar efeitos' : 'Pausar efeitos';
}
effectsToggle.addEventListener('click', () => {
  effectsPaused = !effectsPaused;
  document.documentElement.classList.toggle('motion-paused', effectsPaused);
  syncEffectsToggle();
  syncReveals();
  resetPortrait();
  document.dispatchEvent(new Event('effectschange'));
});
motionQuery.addEventListener('change', syncEffectsToggle);
syncEffectsToggle();
