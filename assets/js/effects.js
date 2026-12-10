'use strict';

// Pointer highlights for project and skill cards, and subtle magnetic buttons.
(() => {
  // Keep the real pointer and normal focus behavior; only the surface moves.
  document.querySelectorAll('[data-magnetic], [data-spotlight]').forEach((element) => {
    let frame = 0;
    const magnetic = element.hasAttribute('data-magnetic');
    function reset() {
      cancelAnimationFrame(frame);
      element.style.removeProperty('--mx');
      element.style.removeProperty('--my');
      element.style.removeProperty('--sx');
      element.style.removeProperty('--sy');
    }
    element.addEventListener('pointermove', (event) => {
      if (!motionAllowed() || !finePointerQuery.matches) return;
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (magnetic) {
          element.style.setProperty('--mx', `${((x / bounds.width - 0.5) * 9).toFixed(2)}px`);
          element.style.setProperty('--my', `${((y / bounds.height - 0.5) * 7).toFixed(2)}px`);
        } else {
          element.style.setProperty('--sx', `${x.toFixed(1)}px`);
          element.style.setProperty('--sy', `${y.toFixed(1)}px`);
        }
      });
    });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    document.addEventListener('effectschange', reset);
    motionQuery.addEventListener('change', reset);
    finePointerQuery.addEventListener('change', reset);
  });

})();
