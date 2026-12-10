'use strict';

(() => {
  const track = document.querySelector('#project-carousel');
  const controls = document.querySelector('[data-project-controls]');
  const previous = controls.querySelector('[data-project-step="-1"]');
  const next = controls.querySelector('[data-project-step="1"]');
  const count = controls.querySelector('[data-project-count]');
  const cards = [...track.children];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const edgeTolerance = 2;
  const dragThreshold = 8;
  const advanceThreshold = 40;
  let drag = null;
  let suppressClick = false;

  function limit() {
    return track.scrollWidth - track.clientWidth;
  }

  function updateControls() {
    const left = track.scrollLeft;
    previous.setAttribute('aria-disabled', String(left <= edgeTolerance));
    next.setAttribute('aria-disabled', String(left >= limit() - edgeTolerance));

    const { left: viewportStart, right: viewportEnd } = track.getBoundingClientRect();
    const visible = cards.map((card, index) => {
      const bounds = card.getBoundingClientRect();
      const overlap = Math.min(viewportEnd, bounds.right) - Math.max(viewportStart, bounds.left);
      return overlap >= bounds.width / 2 ? index + 1 : null;
    }).filter(Boolean);
    if (!visible.length) return;

    const first = visible[0];
    const last = visible[visible.length - 1];
    const label = first === last ? `${first} de ${cards.length}` : `${first}–${last} de ${cards.length}`;
    if (count.textContent !== label) count.textContent = label;
  }

  function scrollTo(left) {
    track.scrollTo({
      left,
      behavior: reducedMotion.matches || document.documentElement.classList.contains('motion-paused') ? 'auto' : 'smooth',
    });
  }

  function snapPositions() {
    const end = limit();
    const start = cards[0].offsetLeft;
    return cards.map((card) => Math.min(end, card.offsetLeft - start));
  }

  function move(step, left = track.scrollLeft) {
    const positions = snapPositions();
    const destination = step > 0
      ? positions.find((offset) => offset > left + edgeTolerance)
      : positions.reverse().find((offset) => offset < left - edgeTolerance);
    if (destination !== undefined) scrollTo(destination);
  }

  function finishDrag(event) {
    if (event.pointerId !== drag?.id) return;
    const start = drag.left;
    const active = drag.active;
    drag = null;
    if (!active) return;

    const current = track.scrollLeft;
    const destination = snapPositions().reduce((best, position) => (
      Math.abs(position - current) < Math.abs(best - current) ? position : best
    ));
    track.classList.remove('is-dragging');
    const moved = current - start;
    if (event.type === 'pointerup' && Math.abs(moved) >= advanceThreshold && Math.abs(destination - start) <= edgeTolerance) {
      move(Math.sign(moved), start);
    } else {
      scrollTo(destination);
    }
  }

  // Touch and trackpads can use the browser's native scrolling.
  track.addEventListener('pointerdown', (event) => {
    suppressClick = false;
    if (event.pointerType !== 'mouse' || event.button !== 0 || limit() <= edgeTolerance) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!event.target.closest('article') || event.target.closest('summary, button')) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: track.scrollLeft, active: false };
  });
  track.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.id) return;
    const distance = drag.x - event.clientX;
    if (!drag.active) {
      if (Math.abs(distance) < dragThreshold || Math.abs(distance) <= Math.abs(drag.y - event.clientY)) return;
      drag.active = true;
      suppressClick = true;
      track.setPointerCapture(event.pointerId);
      track.classList.add('is-dragging');
      window.getSelection()?.removeAllRanges();
    }
    event.preventDefault();
    track.scrollLeft = drag.left + distance;
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) => track.addEventListener(name, finishDrag));
  track.addEventListener('pointerleave', (event) => {
    if (!drag?.active) finishDrag(event);
  });
  track.addEventListener('dragstart', (event) => {
    if (drag) event.preventDefault();
  });
  track.addEventListener('click', (event) => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, { capture: true });

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') scrollTo(event.key === 'Home' ? 0 : limit());
    else move(event.key === 'ArrowRight' ? 1 : -1);
  });
  let scrollTimer;
  track.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateControls, 90);
  }, { passive: true });
  window.addEventListener('resize', updateControls);
  track.classList.add('is-draggable');
  controls.hidden = false;
  updateControls();
})();
